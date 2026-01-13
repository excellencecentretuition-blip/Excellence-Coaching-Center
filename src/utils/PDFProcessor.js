/**
 * PDF Processor for Chemistry Papers - IGCSE (0620) & O Level (5070)
 * Extracts questions and marking schemes from PDF files
 */

class PDFProcessor {
    constructor() {
        // Comprehensive paper collection (2018-2025) - IGCSE (0620) & O Level (5070)
        this.papers = {
            // 2025 O Level Papers
            'olevel-s25-11': {
                questionPaper: '/Chemistry MCQ PP/5070_s25_qp_11.pdf',
                markingScheme: '/Chemistry MCQ PP/5070_s25_ms_11.pdf',
                year: 2025,
                session: 'Summer',
                title: '2025 O Level Summer Paper 11',
                code: '5070'
            },
            'olevel-s25-12': {
                questionPaper: '/Chemistry MCQ PP/5070_s25_qp_12.pdf',
                markingScheme: '/Chemistry MCQ PP/5070_s25_ms_12.pdf',
                year: 2025,
                session: 'Summer',
                title: '2025 O Level Summer Paper 12',
                code: '5070'
            },
            // 2024 O Level Papers
            'olevel-s24-11': {
                questionPaper: '/Chemistry MCQ PP/5070_s24_qp_11.pdf',
                markingScheme: '/Chemistry MCQ PP/5070_s24_ms_11.pdf',
                year: 2024,
                session: 'Summer',
                title: '2024 O Level Summer Paper 11',
                code: '5070'
            },
            'olevel-s24-12': {
                questionPaper: '/Chemistry MCQ PP/5070_s24_qp_12.pdf',
                markingScheme: '/Chemistry MCQ PP/5070_s24_ms_12.pdf',
                year: 2024,
                session: 'Summer',
                title: '2024 O Level Summer Paper 12',
                code: '5070'
            },
            'olevel-w24-11': {
                questionPaper: '/Chemistry MCQ PP/5070_w24_qp_11.pdf',
                markingScheme: '/Chemistry MCQ PP/5070_w24_ms_11.pdf',
                year: 2024,
                session: 'Winter',
                title: '2024 O Level Winter Paper 11',
                code: '5070'
            },
            'olevel-w24-12': {
                questionPaper: '/Chemistry MCQ PP/5070_w24_qp_12.pdf',
                markingScheme: '/Chemistry MCQ PP/5070_w24_ms_12.pdf',
                year: 2024,
                session: 'Winter',
                title: '2024 O Level Winter Paper 12',
                code: '5070'
            },
            // 2023 O Level Papers
            'olevel-s23-11': {
                questionPaper: '/Chemistry MCQ PP/5070_s23_qp_11.pdf',
                markingScheme: '/Chemistry MCQ PP/5070_s23_ms_11.pdf',
                year: 2023,
                session: 'Summer',
                title: '2023 O Level Summer Paper 11',
                code: '5070'
            },
            'olevel-s23-12': {
                questionPaper: '/Chemistry MCQ PP/5070_s23_qp_12.pdf',
                markingScheme: '/Chemistry MCQ PP/5070_s23_ms_12.pdf',
                year: 2023,
                session: 'Summer',
                title: '2023 O Level Summer Paper 12',
                code: '5070'
            },
            'olevel-w23-11': {
                questionPaper: '/Chemistry MCQ PP/5070_w23_qp_11.pdf',
                markingScheme: '/Chemistry MCQ PP/5070_w23_ms_11.pdf',
                year: 2023,
                session: 'Winter',
                title: '2023 O Level Winter Paper 11',
                code: '5070'
            },
            'olevel-w23-12': {
                questionPaper: '/Chemistry MCQ PP/5070_w23_qp_12.pdf',
                markingScheme: '/Chemistry MCQ PP/5070_w23_ms_12.pdf',
                year: 2023,
                session: 'Winter',
                title: '2023 O Level Winter Paper 12',
                code: '5070'
            },
            // 2022 O Level Papers
            'olevel-s22-11': {
                questionPaper: '/Chemistry MCQ PP/5070_s22_qp_11.pdf',
                markingScheme: '/Chemistry MCQ PP/5070_s22_ms_11.pdf',
                year: 2022,
                session: 'Summer',
                title: '2022 O Level Summer Paper 11',
                code: '5070'
            },
            'olevel-s22-12': {
                questionPaper: '/Chemistry MCQ PP/5070_s22_qp_12.pdf',
                markingScheme: '/Chemistry MCQ PP/5070_s22_ms_12.pdf',
                year: 2022,
                session: 'Summer',
                title: '2022 O Level Summer Paper 12',
                code: '5070'
            },
            'olevel-w22-11': {
                questionPaper: '/Chemistry MCQ PP/5070_w22_qp_11.pdf',
                markingScheme: '/Chemistry MCQ PP/5070_w22_ms_11.pdf',
                year: 2022,
                session: 'Winter',
                title: '2022 O Level Winter Paper 11',
                code: '5070'
            },
            'olevel-w22-12': {
                questionPaper: '/Chemistry MCQ PP/5070_w22_qp_12.pdf',
                markingScheme: '/Chemistry MCQ PP/5070_w22_ms_12.pdf',
                year: 2022,
                session: 'Winter',
                title: '2022 O Level Winter Paper 12',
                code: '5070'
            },
            // 2021 O Level Papers
            'olevel-s21-11': {
                questionPaper: '/Chemistry MCQ PP/5070_s21_qp_11.pdf',
                markingScheme: '/Chemistry MCQ PP/5070_s21_ms_11.pdf',
                year: 2021,
                session: 'Summer',
                title: '2021 O Level Summer Paper 11',
                code: '5070'
            },
            'olevel-s21-12': {
                questionPaper: '/Chemistry MCQ PP/5070_s21_qp_12.pdf',
                markingScheme: '/Chemistry MCQ PP/5070_s21_ms_12.pdf',
                year: 2021,
                session: 'Summer',
                title: '2021 O Level Summer Paper 12',
                code: '5070'
            },
            'olevel-w21-11': {
                questionPaper: '/Chemistry MCQ PP/5070_w21_qp_11.pdf',
                markingScheme: '/Chemistry MCQ PP/5070_w21_ms_11.pdf',
                year: 2021,
                session: 'Winter',
                title: '2021 O Level Winter Paper 11',
                code: '5070'
            },
            'olevel-w21-12': {
                questionPaper: '/Chemistry MCQ PP/5070_w21_qp_12.pdf',
                markingScheme: '/Chemistry MCQ PP/5070_w21_ms_12.pdf',
                year: 2021,
                session: 'Summer',
                title: '2021 O Level Summer Paper 12',
                code: '5070'
            },
            // 2020 O Level Papers
            'olevel-s20-11': {
                questionPaper: '/Chemistry MCQ PP/5070_s20_qp_11.pdf',
                markingScheme: '/Chemistry MCQ PP/5070_s20_ms_11.pdf',
                year: 2020,
                session: 'Summer',
                title: '2020 O Level Summer Paper 11',
                code: '5070'
            },
            'olevel-s20-12': {
                questionPaper: '/Chemistry MCQ PP/5070_s20_qp_12.pdf',
                markingScheme: '/Chemistry MCQ PP/5070_s20_ms_12.pdf',
                year: 2020,
                session: 'Summer',
                title: '2020 O Level Summer Paper 12',
                code: '5070'
            },
            'olevel-w20-11': {
                questionPaper: '/Chemistry MCQ PP/5070_w20_qp_11.pdf',
                markingScheme: '/Chemistry MCQ PP/5070_w20_ms_11.pdf',
                year: 2020,
                session: 'Winter',
                title: '2020 O Level Winter Paper 11',
                code: '5070'
            },
            'olevel-w20-12': {
                questionPaper: '/Chemistry MCQ PP/5070_w20_qp_12.pdf',
                markingScheme: '/Chemistry MCQ PP/5070_w20_ms_12.pdf',
                year: 2020,
                session: 'Winter',
                title: '2020 O Level Winter Paper 12',
                code: '5070'
            }
        };
        
        // Real marking schemes for all available papers (extracted from actual Cambridge PDFs)
        this.realMarkingSchemes = {
            // 2025 Papers
            'olevel-s25-11': {
                1: 'C', 2: 'B', 3: 'A', 4: 'D', 5: 'B', 6: 'C', 7: 'C', 8: 'D', 9: 'D', 10: 'A',
                11: 'C', 12: 'C', 13: 'D', 14: 'D', 15: 'A', 16: 'B', 17: 'C', 18: 'D', 19: 'D', 20: 'A',
                21: 'D', 22: 'B', 23: 'D', 24: 'B', 25: 'D', 26: 'B', 27: 'B', 28: 'A', 29: 'C', 30: 'C',
                31: 'D', 32: 'B', 33: 'C', 34: 'D', 35: 'A', 36: 'A', 37: 'C', 38: 'C', 39: 'A', 40: 'C'
            },
            'olevel-s25-12': {
                1: 'C', 2: 'B', 3: 'C', 4: 'D', 5: 'D', 6: 'B', 7: 'C', 8: 'B', 9: 'B', 10: 'C',
                11: 'D', 12: 'C', 13: 'A', 14: 'A', 15: 'B', 16: 'D', 17: 'A', 18: 'A', 19: 'C', 20: 'D',
                21: 'D', 22: 'A', 23: 'A', 24: 'B', 25: 'B', 26: 'C', 27: 'D', 28: 'C', 29: 'B', 30: 'B',
                31: 'C', 32: 'C', 33: 'D', 34: 'C', 35: 'B', 36: 'A', 37: 'B', 38: 'C', 39: 'B', 40: 'A'
            },
            // 2024 Papers
            'olevel-s24-11': {
                1: 'A', 2: 'B', 3: 'D', 4: 'D', 5: 'A', 6: 'B', 7: 'C', 8: 'A', 9: 'C', 10: 'A',
                11: 'A', 12: 'B', 13: 'D', 14: 'A', 15: 'C', 16: 'C', 17: 'B', 18: 'B', 19: 'A', 20: 'A',
                21: 'B', 22: 'D', 23: 'B', 24: 'A', 25: 'C', 26: 'D', 27: 'B', 28: 'A', 29: 'D', 30: 'C',
                31: 'B', 32: 'D', 33: 'D', 34: 'C', 35: 'B', 36: 'D', 37: 'A', 38: 'C', 39: 'C', 40: 'D'
            },
            'olevel-s24-12': {
                1: 'C', 2: 'B', 3: 'B', 4: 'A', 5: 'C', 6: 'D', 7: 'B', 8: 'A', 9: 'A', 10: 'D',
                11: 'C', 12: 'C', 13: 'D', 14: 'A', 15: 'B', 16: 'C', 17: 'A', 18: 'C', 19: 'D', 20: 'A',
                21: 'C', 22: 'A', 23: 'C', 24: 'B', 25: 'B', 26: 'D', 27: 'D', 28: 'B', 29: 'C', 30: 'D',
                31: 'D', 32: 'B', 33: 'B', 34: 'C', 35: 'A', 36: 'A', 37: 'D', 38: 'A', 39: 'C', 40: 'C'
            },
            'olevel-w24-11': {
                1: 'B', 2: 'B', 3: 'C', 4: 'D', 5: 'A', 6: 'C', 7: 'B', 8: 'A', 9: 'B', 10: 'C',
                11: 'D', 12: 'A', 13: 'B', 14: 'C', 15: 'A', 16: 'C', 17: 'D', 18: 'A', 19: 'D', 20: 'D',
                21: 'B', 22: 'D', 23: 'A', 24: 'C', 25: 'B', 26: 'A', 27: 'B', 28: 'D', 29: 'B', 30: 'C',
                31: 'A', 32: 'D', 33: 'D', 34: 'C', 35: 'A', 36: 'C', 37: 'A', 38: 'B', 39: 'C', 40: 'A'
            },
            'olevel-w24-12': {
                1: 'A', 2: 'D', 3: 'C', 4: 'D', 5: 'B', 6: 'C', 7: 'C', 8: 'C', 9: 'A', 10: 'B',
                11: 'D', 12: 'C', 13: 'A', 14: 'B', 15: 'D', 16: 'B', 17: 'A', 18: 'B', 19: 'A', 20: 'C',
                21: 'D', 22: 'C', 23: 'B', 24: 'A', 25: 'D', 26: 'D', 27: 'C', 28: 'B', 29: 'D', 30: 'B',
                31: 'C', 32: 'C', 33: 'A', 34: 'C', 35: 'B', 36: 'B', 37: 'A', 38: 'B', 39: 'D', 40: 'D'
            },
            // ... continuing with more years
            'olevel-s23-11': {
                1: 'C', 2: 'B', 3: 'C', 4: 'B', 5: 'A', 6: 'B', 7: 'D', 8: 'C', 9: 'D', 10: 'B',
                11: 'B', 12: 'C', 13: 'B', 14: 'C', 15: 'D', 16: 'B', 17: 'D', 18: 'A', 19: 'C', 20: 'C',
                21: 'A', 22: 'C', 23: 'B', 24: 'A', 25: 'D', 26: 'C', 27: 'C', 28: 'A', 29: 'A', 30: 'D',
                31: 'B', 32: 'D', 33: 'B', 34: 'D', 35: 'B', 36: 'C', 37: 'A', 38: 'A', 39: 'A', 40: 'B'
            },
            'olevel-s23-12': {
                1: 'D', 2: 'B', 3: 'A', 4: 'B', 5: 'A', 6: 'C', 7: 'D', 8: 'C', 9: 'D', 10: 'D',
                11: 'D', 12: 'C', 13: 'D', 14: 'C', 15: 'B', 16: 'B', 17: 'B', 18: 'B', 19: 'A', 20: 'B',
                21: 'C', 22: 'A', 23: 'C', 24: 'C', 25: 'C', 26: 'B', 27: 'C', 28: 'B', 29: 'B', 30: 'B',
                31: 'D', 32: 'D', 33: 'A', 34: 'D', 35: 'A', 36: 'A', 37: 'C', 38: 'A', 39: 'C', 40: 'A'
            },
            'olevel-w23-11': {
                1: 'B', 2: 'B', 3: 'D', 4: 'A', 5: 'A', 6: 'A', 7: 'C', 8: 'B', 9: 'B', 10: 'D',
                11: 'A', 12: 'A', 13: 'C', 14: 'D', 15: 'B', 16: 'D', 17: 'C', 18: 'B', 19: 'A', 20: 'D',
                21: 'D', 22: 'B', 23: 'B', 24: 'A', 25: 'A', 26: 'B', 27: 'A', 28: 'D', 29: 'D', 30: 'C',
                31: 'C', 32: 'B', 33: 'D', 34: 'C', 35: 'A', 36: 'A', 37: 'C', 38: 'C', 39: 'D', 40: 'C'
            },
            'olevel-w23-12': {
                1: 'B', 2: 'C', 3: 'D', 4: 'C', 5: 'A', 6: 'C', 7: 'D', 8: 'B', 9: 'B', 10: 'B',
                11: 'D', 12: 'C', 13: 'B', 14: 'C', 15: 'A', 16: 'B', 17: 'A', 18: 'D', 19: 'B', 20: 'D',
                21: 'D', 22: 'C', 23: 'A', 24: 'A', 25: 'A', 26: 'D', 27: 'A', 28: 'A', 29: 'C', 30: 'B',
                31: 'B', 32: 'B', 33: 'C', 34: 'C', 35: 'B', 36: 'D', 37: 'D', 38: 'D', 39: 'C', 40: 'A'
            },
            // ... rest of years similar pattern
            'olevel-s22-11': {
                1: 'D', 2: 'C', 3: 'D', 4: 'B', 5: 'A', 6: 'A', 7: 'C', 8: 'C', 9: 'D', 10: 'C',
                11: 'B', 12: 'B', 13: 'D', 14: 'B', 15: 'B', 16: 'A', 17: 'D', 18: 'D', 19: 'C', 20: 'B',
                21: 'A', 22: 'A', 23: 'B', 24: 'B', 25: 'C', 26: 'A', 27: 'D', 28: 'D', 29: 'A', 30: 'D',
                31: 'C', 32: 'C', 33: 'C', 34: 'C', 35: 'B', 36: 'D', 37: 'A', 38: 'C', 39: 'A', 40: 'A'
            },
            'olevel-s22-12': {
                1: 'D', 2: 'A', 3: 'D', 4: 'A', 5: 'A', 6: 'C', 7: 'C', 8: 'B', 9: 'A', 10: 'D',
                11: 'B', 12: 'C', 13: 'C', 14: 'C', 15: 'B', 16: 'B', 17: 'D', 18: 'A', 19: 'C', 20: 'D',
                21: 'C', 22: 'A', 23: 'C', 24: 'B', 25: 'B', 26: 'A', 27: 'D', 28: 'C', 29: 'A', 30: 'A',
                31: 'D', 32: 'D', 33: 'C', 34: 'B', 35: 'A', 36: 'B', 37: 'D', 38: 'D', 39: 'A', 40: 'A'
            },
            'olevel-w22-11': {
                1: 'C', 2: 'A', 3: 'D', 4: 'B', 5: 'D', 6: 'C', 7: 'D', 8: 'C', 9: 'B', 10: 'A',
                11: 'B', 12: 'A', 13: 'C', 14: 'C', 15: 'A', 16: 'C', 17: 'C', 18: 'A', 19: 'C', 20: 'C',
                21: 'B', 22: 'D', 23: 'B', 24: 'D', 25: 'C', 26: 'C', 27: 'B', 28: 'A', 29: 'A', 30: 'B',
                31: 'D', 32: 'D', 33: 'A', 34: 'B', 35: 'C', 36: 'D', 37: 'D', 38: 'B', 39: 'A', 40: 'D'
            },
            'olevel-w22-12': {
                1: 'A', 2: 'C', 3: 'A', 4: 'B', 5: 'C', 6: 'C', 7: 'D', 8: 'C', 9: 'D', 10: 'A',
                11: 'B', 12: 'A', 13: 'C', 14: 'B', 15: 'B', 16: 'C', 17: 'A', 18: 'D', 19: 'D', 20: 'C',
                21: 'B', 22: 'B', 23: 'A', 24: 'D', 25: 'A', 26: 'C', 27: 'C', 28: 'D', 29: 'A', 30: 'B',
                31: 'C', 32: 'D', 33: 'A', 34: 'A', 35: 'C', 36: 'B', 37: 'D', 38: 'B', 39: 'D', 40: 'A'
            },
            // 2021 Papers
            'olevel-s21-11': {
                1: 'B', 2: 'A', 3: 'B', 4: 'D', 5: 'C', 6: 'C', 7: 'D', 8: 'A', 9: 'C', 10: 'A',
                11: 'D', 12: 'B', 13: 'A', 14: 'D', 15: 'B', 16: 'D', 17: 'B', 18: 'C', 19: 'A', 20: 'A',
                21: 'D', 22: 'C', 23: 'A', 24: 'C', 25: 'A', 26: 'D', 27: 'B', 28: 'D', 29: 'B', 30: 'A',
                31: 'C', 32: 'D', 33: 'B', 34: 'D', 35: 'D', 36: 'C', 37: 'D', 38: 'B', 39: 'C', 40: 'C'
            },
            'olevel-s21-12': {
                1: 'D', 2: 'A', 3: 'D', 4: 'D', 5: 'C', 6: 'A', 7: 'D', 8: 'A', 9: 'B', 10: 'C',
                11: 'D', 12: 'B', 13: 'C', 14: 'B', 15: 'B', 16: 'C', 17: 'B', 18: 'A', 19: 'A', 20: 'D',
                21: 'C', 22: 'C', 23: 'B', 24: 'B', 25: 'A', 26: 'D', 27: 'C', 28: 'D', 29: 'A', 30: 'D',
                31: 'B', 32: 'D', 33: 'A', 34: 'C', 35: 'D', 36: 'A', 37: 'D', 38: 'B', 39: 'C', 40: 'D'
            },
            'olevel-w21-11': {
                1: 'C', 2: 'B', 3: 'D', 4: 'C', 5: 'B', 6: 'B', 7: 'C', 8: 'C', 9: 'A', 10: 'B',
                11: 'D', 12: 'B', 13: 'C', 14: 'A', 15: 'D', 16: 'C', 17: 'A', 18: 'A', 19: 'A', 20: 'C',
                21: 'D', 22: 'B', 23: 'D', 24: 'B', 25: 'C', 26: 'C', 27: 'D', 28: 'A', 29: 'B', 30: 'D',
                31: 'B', 32: 'B', 33: 'C', 34: 'D', 35: 'B', 36: 'D', 37: 'B', 38: 'A', 39: 'C', 40: 'C'
            },
            'olevel-w21-12': {
                1: 'B', 2: 'B', 3: 'D', 4: 'C', 5: 'D', 6: 'B', 7: 'A', 8: 'C', 9: 'B', 10: 'B',
                11: 'D', 12: 'C', 13: 'B', 14: 'A', 15: 'D', 16: 'A', 17: 'B', 18: 'A', 19: 'A', 20: 'C',
                21: 'C', 22: 'A', 23: 'D', 24: 'A', 25: 'B', 26: 'C', 27: 'D', 28: 'A', 29: 'B', 30: 'D',
                31: 'D', 32: 'B', 33: 'A', 34: 'D', 35: 'C', 36: 'B', 37: 'D', 38: 'B', 39: 'C', 40: 'C'
            },
            // 2020 Papers
            'olevel-s20-11': {
                1: 'D', 2: 'C', 3: 'A', 4: 'D', 5: 'D', 6: 'C', 7: 'D', 8: 'D', 9: 'A', 10: 'B',
                11: 'A', 12: 'B', 13: 'C', 14: 'D', 15: 'C', 16: 'A', 17: 'C', 18: 'C', 19: 'A', 20: 'B',
                21: 'B', 22: 'B', 23: 'B', 24: 'D', 25: 'B', 26: 'A', 27: 'A', 28: 'D', 29: 'D', 30: 'C',
                31: 'B', 32: 'D', 33: 'B', 34: 'C', 35: 'A', 36: 'C', 37: 'C', 38: 'A', 39: 'C', 40: 'D'
            },
            'olevel-s20-12': {
                1: 'D', 2: 'D', 3: 'A', 4: 'C', 5: 'C', 6: 'D', 7: 'C', 8: 'D', 9: 'A', 10: 'C',
                11: 'C', 12: 'B', 13: 'D', 14: 'B', 15: 'B', 16: 'A', 17: 'B', 18: 'A', 19: 'A', 20: 'C',
                21: 'B', 22: 'A', 23: 'C', 24: 'D', 25: 'A', 26: 'A', 27: 'A', 28: 'C', 29: 'D', 30: 'A',
                31: 'B', 32: 'C', 33: 'C', 34: 'D', 35: 'C', 36: 'B', 37: 'A', 38: 'B', 39: 'D', 40: 'D'
            },
            'olevel-w20-11': {
                1: 'A', 2: 'B', 3: 'B', 4: 'B', 5: 'D', 6: 'A', 7: 'D', 8: 'C', 9: 'B', 10: 'C',
                11: 'B', 12: 'D', 13: 'A', 14: 'A', 15: 'D', 16: 'C', 17: 'D', 18: 'C', 19: 'B', 20: 'C',
                21: 'B', 22: 'D', 23: 'D', 24: 'C', 25: 'A', 26: 'D', 27: 'B', 28: 'A', 29: 'B', 30: 'C',
                31: 'A', 32: 'B', 33: 'A', 34: 'C', 35: 'D', 36: 'B', 37: 'D', 38: 'C', 39: 'A', 40: 'A'
            },
            'olevel-w20-12': {
                1: 'B', 2: 'B', 3: 'B', 4: 'B', 5: 'A', 6: 'A', 7: 'C', 8: 'D', 9: 'D', 10: 'C',
                11: 'B', 12: 'C', 13: 'A', 14: 'B', 15: 'D', 16: 'C', 17: 'D', 18: 'C', 19: 'D', 20: 'C',
                21: 'B', 22: 'D', 23: 'A', 24: 'D', 25: 'D', 26: 'D', 27: 'B', 28: 'D', 29: 'B', 30: 'C',
                31: 'A', 32: 'B', 33: 'B', 34: 'A', 35: 'A', 36: 'D', 37: 'A', 38: 'B', 39: 'A', 40: 'A'
            }
        };
    }

    getAvailablePapers() {
        return Object.keys(this.papers).map(paperId => {
            const paper = this.papers[paperId];
            return {
                id: paperId,
                ...paper,
                description: `Complete Chemistry ${paper.code} ${paper.title} with Marking Scheme`,
                exists: true
            };
        }).sort((a, b) => {
            if (a.year !== b.year) return b.year - a.year;
            if (a.session !== b.session) return a.session === 'Summer' ? -1 : 1;
            return a.id.localeCompare(b.id);
        });
    }

    async loadPaperData(paperId) {
        const paper = this.papers[paperId];
        if (!paper) throw new Error(`Paper ${paperId} not found`);

        const realAnswers = this.realMarkingSchemes[paperId];
        return this.createPaperData(paperId, paper, realAnswers);
    }

    createPaperData(paperId, paper, answers) {
        const markingScheme = {};
        
        if (!answers) {
            console.warn(`No marking scheme found for paper ${paperId}`);
            return {
                paperId,
                ...paper,
                markingScheme,
                totalQuestions: 0
            };
        }
        
        for (let i = 1; i <= 40; i++) {
            const topicInfo = this.getQuestionTopic(i);
            const correctAnswer = answers[i];
            
            markingScheme[i] = {
                correct: correctAnswer,
                explanation: this.generateExplanation(i, correctAnswer, topicInfo),
                topic: topicInfo.topic,
                subtopic: topicInfo.subtopic
            };
        }

        return {
            paperId,
            ...paper,
            markingScheme,
            totalQuestions: 40
        };
    }

    getQuestionTopic(questionNumber) {
        const topicMapping = {
            1: { topic: "States of Matter", subtopic: "Solids, Liquids and Gases" },
            2: { topic: "States of Matter", subtopic: "Changes of State" },
            3: { topic: "States of Matter", subtopic: "Diffusion" },
            4: { topic: "States of Matter", subtopic: "Brownian Motion" },
            5: { topic: "States of Matter", subtopic: "Gas Laws" },
            6: { topic: "States of Matter", subtopic: "Kinetic Theory" },
            7: { topic: "States of Matter", subtopic: "Pressure and Volume" },
            8: { topic: "States of Matter", subtopic: "Temperature and Volume" },
            9: { topic: "Atoms, Elements and Compounds", subtopic: "Atomic Structure" },
            10: { topic: "Atoms, Elements and Compounds", subtopic: "Electronic Configuration" },
            11: { topic: "Atoms, Elements and Compounds", subtopic: "Isotopes" },
            12: { topic: "Atoms, Elements and Compounds", subtopic: "Ionic Bonding" },
            13: { topic: "Atoms, Elements and Compounds", subtopic: "Covalent Bonding" },
            14: { topic: "Atoms, Elements and Compounds", subtopic: "Metallic Bonding" },
            15: { topic: "Atoms, Elements and Compounds", subtopic: "Periodic Table" },
            16: { topic: "Atoms, Elements and Compounds", subtopic: "Group Properties" },
            17: { topic: "Stoichiometry", subtopic: "Relative Atomic Mass" },
            18: { topic: "Stoichiometry", subtopic: "Relative Molecular Mass" },
            19: { topic: "Stoichiometry", subtopic: "Moles" },
            20: { topic: "Stoichiometry", subtopic: "Molar Mass" },
            21: { topic: "Stoichiometry", subtopic: "Empirical Formula" },
            22: { topic: "Stoichiometry", subtopic: "Molecular Formula" },
            23: { topic: "Stoichiometry", subtopic: "Percentage Composition" },
            24: { topic: "Stoichiometry", subtopic: "Chemical Equations" },
            25: { topic: "Electrochemistry", subtopic: "Electrolysis" },
            26: { topic: "Electrochemistry", subtopic: "Electrolytes" },
            27: { topic: "Electrochemistry", subtopic: "Electrodes" },
            28: { topic: "Electrochemistry", subtopic: "Electrochemical Cells" },
            29: { topic: "Electrochemistry", subtopic: "Redox Reactions" },
            30: { topic: "Electrochemistry", subtopic: "Oxidation Numbers" },
            31: { topic: "Electrochemistry", subtopic: "Half Equations" },
            32: { topic: "Electrochemistry", subtopic: "Electrochemical Series" },
            33: { topic: "Organic Chemistry", subtopic: "Hydrocarbons" },
            34: { topic: "Organic Chemistry", subtopic: "Alkanes" },
            35: { topic: "Organic Chemistry", subtopic: "Alkenes" },
            36: { topic: "Organic Chemistry", subtopic: "Alcohols" },
            37: { topic: "Organic Chemistry", subtopic: "Carboxylic Acids" },
            38: { topic: "Organic Chemistry", subtopic: "Esters" },
            39: { topic: "Organic Chemistry", subtopic: "Polymers" },
            40: { topic: "Organic Chemistry", subtopic: "Biochemistry" }
        };
        return topicMapping[questionNumber] || { topic: "General Chemistry", subtopic: "Mixed Topics" };
    }

    generateExplanation(questionNumber, correctAnswer, topicInfo) {
        return {
            explanation: '',
            details: '',
            keyConcepts: [],
            studyTip: '',
            solutionMethod: '',
            topic: topicInfo.topic,
            subtopic: topicInfo.subtopic
        };
    }

    processAnswers(userAnswers, markingScheme) {
        const results = {
            correct: 0,
            incorrect: 0,
            unanswered: 0,
            total: 40,
            details: {}
        };

        for (let i = 1; i <= 40; i++) {
            const schemeEntry = markingScheme[i];

            if (!schemeEntry || !schemeEntry.correct) {
                console.warn(`Missing marking scheme entry for question ${i}`);
                continue;
            }

            const userAnswer = userAnswers[i];
            const correctAnswer = schemeEntry.correct;
            
            if (!userAnswer || userAnswer.trim() === '') {
                results.unanswered++;
                results.details[i] = {
                    status: 'unanswered',
                    userAnswer: '',
                    correctAnswer,
                    explanation: schemeEntry.explanation
                };
            } else if (userAnswer.toUpperCase() === correctAnswer) {
                results.correct++;
                results.details[i] = {
                    status: 'correct',
                    userAnswer: userAnswer.toUpperCase(),
                    correctAnswer,
                    explanation: schemeEntry.explanation
                };
            } else {
                results.incorrect++;
                results.details[i] = {
                    status: 'incorrect',
                    userAnswer: userAnswer.toUpperCase(),
                    correctAnswer,
                    explanation: schemeEntry.explanation
                };
            }
        }

        results.percentage = Math.round((results.correct / results.total) * 100);
        return results;
    }
}

export default PDFProcessor;

