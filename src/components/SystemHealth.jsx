import React, { useState, useEffect } from 'react';
import { supabase } from '../utils/supabase';
import './SystemHealth.css';

function SystemHealth() {
  const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState({
    concurrentUsers: 0,
    avgSessionLength: 0,
    totalSessions: 0,
    peakHour: null,
    peakHourCount: 0,
    deviceBreakdown: {},
    browserBreakdown: {}
  });
  const [hourlyData, setHourlyData] = useState([]);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    loadSystemHealth();
    // Refresh every 30 seconds
    const interval = setInterval(() => {
      loadSystemHealth();
      setRefreshKey(prev => prev + 1);
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const loadSystemHealth = async () => {
    try {
      setLoading(true);

      // 1. Get concurrent users (active sessions in last 5 minutes)
      const fiveMinutesAgo = new Date();
      fiveMinutesAgo.setMinutes(fiveMinutesAgo.getMinutes() - 5);
      
      const { data: activeSessions, error: activeError } = await supabase
        .from('user_sessions')
        .select('user_id')
        .eq('is_active', true)
        .gte('updated_at', fiveMinutesAgo.toISOString());

      const concurrentUsers = activeSessions ? new Set(activeSessions.map(s => s.user_id)).size : 0;

      // 2. Get average session length (last 30 days)
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

      const { data: completedSessions, error: sessionsError } = await supabase
        .from('user_sessions')
        .select('duration_seconds')
        .gte('session_start', thirtyDaysAgo.toISOString())
        .not('duration_seconds', 'is', null)
        .gte('duration_seconds', 0);

      let avgSessionLength = 0;
      let totalSessions = 0;
      if (completedSessions && completedSessions.length > 0) {
        totalSessions = completedSessions.length;
        const totalDuration = completedSessions.reduce((sum, s) => sum + (s.duration_seconds || 0), 0);
        avgSessionLength = Math.floor(totalDuration / totalSessions);
      }

      // 3. Get peak usage times (last 7 days, hourly breakdown)
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

      const { data: hourlySessions, error: hourlyError } = await supabase
        .from('user_sessions')
        .select('session_start')
        .gte('session_start', sevenDaysAgo.toISOString());

      // Calculate hourly distribution
      const hourlyCounts = {};
      if (hourlySessions) {
        hourlySessions.forEach(session => {
          const hour = new Date(session.session_start).getHours();
          hourlyCounts[hour] = (hourlyCounts[hour] || 0) + 1;
        });
      }

      // Find peak hour
      let peakHour = null;
      let peakHourCount = 0;
      Object.entries(hourlyCounts).forEach(([hour, count]) => {
        if (count > peakHourCount) {
          peakHourCount = count;
          peakHour = parseInt(hour);
        }
      });

      // Format hourly data for chart
      const hourlyDataFormatted = Array.from({ length: 24 }, (_, hour) => ({
        hour,
        label: `${hour}:00`,
        count: hourlyCounts[hour] || 0
      }));

      // 4. Get device breakdown
      const { data: deviceData, error: deviceError } = await supabase
        .from('user_sessions')
        .select('device_type')
        .gte('session_start', sevenDaysAgo.toISOString())
        .not('device_type', 'is', null);

      const deviceBreakdown = {};
      if (deviceData) {
        deviceData.forEach(session => {
          const device = session.device_type || 'unknown';
          deviceBreakdown[device] = (deviceBreakdown[device] || 0) + 1;
        });
      }

      // 5. Get browser breakdown
      const { data: browserData, error: browserError } = await supabase
        .from('user_sessions')
        .select('browser_name')
        .gte('session_start', sevenDaysAgo.toISOString())
        .not('browser_name', 'is', null);

      const browserBreakdown = {};
      if (browserData) {
        browserData.forEach(session => {
          const browser = session.browser_name || 'unknown';
          browserBreakdown[browser] = (browserBreakdown[browser] || 0) + 1;
        });
      }

      setMetrics({
        concurrentUsers,
        avgSessionLength,
        totalSessions,
        peakHour,
        peakHourCount,
        deviceBreakdown,
        browserBreakdown
      });
      setHourlyData(hourlyDataFormatted);

      if (activeError || sessionsError || hourlyError || deviceError || browserError) {
        console.warn('Some errors loading system health:', {
          activeError, sessionsError, hourlyError, deviceError, browserError
        });
      }
    } catch (error) {
      console.error('Error loading system health:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDuration = (seconds) => {
    if (seconds < 60) return `${seconds}s`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}min`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}min`;
  };

  const formatHour = (hour) => {
    if (hour === null) return 'N/A';
    const period = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
    return `${displayHour}:00 ${period}`;
  };

  const getMaxCount = (data) => {
    return Math.max(...data.map(d => d.count), 1);
  };

  if (loading && refreshKey === 0) {
    return <div className="system-health loading">Loading system health metrics...</div>;
  }

  const totalDeviceSessions = Object.values(metrics.deviceBreakdown).reduce((sum, count) => sum + count, 0);
  const totalBrowserSessions = Object.values(metrics.browserBreakdown).reduce((sum, count) => sum + count, 0);
  const maxHourlyCount = getMaxCount(hourlyData);

  return (
    <div className="system-health">
      <div className="system-health-header">
        <span className="refresh-indicator">Last updated: {new Date().toLocaleTimeString()}</span>
      </div>

      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-icon">👥</div>
          <div className="metric-content">
            <h3>Concurrent Users</h3>
            <p className="metric-value">{metrics.concurrentUsers}</p>
            <p className="metric-subtitle">Active in last 5 minutes</p>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon">⏱️</div>
          <div className="metric-content">
            <h3>Average Session Length</h3>
            <p className="metric-value">{formatDuration(metrics.avgSessionLength)}</p>
            <p className="metric-subtitle">Last 30 days</p>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon">📈</div>
          <div className="metric-content">
            <h3>Total Sessions</h3>
            <p className="metric-value">{metrics.totalSessions}</p>
            <p className="metric-subtitle">Last 30 days</p>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon">⏰</div>
          <div className="metric-content">
            <h3>Peak Usage Time</h3>
            <p className="metric-value">{formatHour(metrics.peakHour)}</p>
            <p className="metric-subtitle">{metrics.peakHourCount} sessions</p>
          </div>
        </div>
      </div>

      {/* Peak Usage Hours Chart */}
      <div className="chart-section">
        <h3>📊 Peak Usage Times (Last 7 Days)</h3>
        <div className="hourly-chart">
          {hourlyData.map(data => (
            <div key={data.hour} className="hourly-bar-container">
              <div className="hourly-bar-label">{data.hour % 12 === 0 ? 12 : data.hour % 12}</div>
              <div className="hourly-bar">
                <div
                  className="hourly-bar-fill"
                  style={{
                    height: `${(data.count / maxHourlyCount) * 100}%`,
                    backgroundColor: data.hour === metrics.peakHour ? '#667eea' : '#cbd5e0'
                  }}
                  title={`${data.label}: ${data.count} sessions`}
                >
                  {data.count > 0 && <span className="bar-count">{data.count}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="chart-legend">
          <span>Hour of Day (24-hour format)</span>
        </div>
      </div>

      {/* Device Breakdown */}
      <div className="breakdown-section">
        <div className="breakdown-card">
          <h3>📱 Device Breakdown</h3>
          <div className="breakdown-content">
            {Object.keys(metrics.deviceBreakdown).length > 0 ? (
              Object.entries(metrics.deviceBreakdown)
                .sort((a, b) => b[1] - a[1])
                .map(([device, count]) => {
                  const percentage = totalDeviceSessions > 0 
                    ? ((count / totalDeviceSessions) * 100).toFixed(1)
                    : 0;
                  return (
                    <div key={device} className="breakdown-item">
                      <div className="breakdown-header">
                        <span className="breakdown-label">
                          {device.charAt(0).toUpperCase() + device.slice(1)}
                        </span>
                        <span className="breakdown-value">{count} ({percentage}%)</span>
                      </div>
                      <div className="breakdown-bar">
                        <div
                          className="breakdown-bar-fill"
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })
            ) : (
              <p className="no-data">No device data available</p>
            )}
          </div>
        </div>

        <div className="breakdown-card">
          <h3>🌐 Browser Breakdown</h3>
          <div className="breakdown-content">
            {Object.keys(metrics.browserBreakdown).length > 0 ? (
              Object.entries(metrics.browserBreakdown)
                .sort((a, b) => b[1] - a[1])
                .map(([browser, count]) => {
                  const percentage = totalBrowserSessions > 0 
                    ? ((count / totalBrowserSessions) * 100).toFixed(1)
                    : 0;
                  return (
                    <div key={browser} className="breakdown-item">
                      <div className="breakdown-header">
                        <span className="breakdown-label">{browser}</span>
                        <span className="breakdown-value">{count} ({percentage}%)</span>
                      </div>
                      <div className="breakdown-bar">
                        <div
                          className="breakdown-bar-fill"
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })
            ) : (
              <p className="no-data">No browser data available</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SystemHealth;

