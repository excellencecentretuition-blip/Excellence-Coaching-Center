/**
 * PDF Processor for Physics Papers - O Level (5054)
 * Extracts questions and marking schemes from PDF files
 * Similar structure to Chemistry PDFProcessor
 */

class PhysicsPDFProcessor {
    constructor() {
        // Initialize with actual papers
        this.initializePapers();
    }
    
    initializePapers() {
        // Physics 5054 Paper 1 (MCQ) papers collection
        // Papers from 2018-2025 (Summer and Winter)
        this.papers = {
            // 2025 Summer Papers
            'physics-p1-s25-11': {
                questionPaper: '/Physics MCQ PP/5054_s25_qp_11.pdf',
                markingScheme: '/Physics MCQ PP/5054_s25_ms_11.pdf',
                year: 2025,
                session: 'Summer',
                title: '2025 O Level Summer Paper 11',
                code: '5054',
                paperNumber: 1
            },
            'physics-p1-s25-12': {
                questionPaper: '/Physics MCQ PP/5054_s25_qp_12.pdf',
                markingScheme: '/Physics MCQ PP/5054_s25_ms_12.pdf',
                year: 2025,
                session: 'Summer',
                title: '2025 O Level Summer Paper 12',
                code: '5054',
                paperNumber: 1
            },
            // 2024 Winter Papers
            'physics-p1-w24-11': {
                questionPaper: '/Physics MCQ PP/5054_w24_qp_11.pdf',
                markingScheme: '/Physics MCQ PP/5054_w24_ms_11.pdf',
                year: 2024,
                session: 'Winter',
                title: '2024 O Level Winter Paper 11',
                code: '5054',
                paperNumber: 1
            },
            'physics-p1-w24-12': {
                questionPaper: '/Physics MCQ PP/5054_w24_qp_12.pdf',
                markingScheme: '/Physics MCQ PP/5054_w24_ms_12.pdf',
                year: 2024,
                session: 'Winter',
                title: '2024 O Level Winter Paper 12',
                code: '5054',
                paperNumber: 1
            },
            // 2024 Summer Papers
            'physics-p1-s24-11': {
                questionPaper: '/Physics MCQ PP/5054_s24_qp_11.pdf',
                markingScheme: '/Physics MCQ PP/5054_s24_ms_11.pdf',
                year: 2024,
                session: 'Summer',
                title: '2024 O Level Summer Paper 11',
                code: '5054',
                paperNumber: 1
            },
            'physics-p1-s24-12': {
                questionPaper: '/Physics MCQ PP/5054_s24_qp_12.pdf',
                markingScheme: '/Physics MCQ PP/5054_s24_ms_12.pdf',
                year: 2024,
                session: 'Summer',
                title: '2024 O Level Summer Paper 12',
                code: '5054',
                paperNumber: 1
            },
            // 2023 Winter Papers
            'physics-p1-w23-11': {
                questionPaper: '/Physics MCQ PP/5054_w23_qp_11.pdf',
                markingScheme: '/Physics MCQ PP/5054_w23_ms_11.pdf',
                year: 2023,
                session: 'Winter',
                title: '2023 O Level Winter Paper 11',
                code: '5054',
                paperNumber: 1
            },
            'physics-p1-w23-12': {
                questionPaper: '/Physics MCQ PP/5054_w23_qp_12.pdf',
                markingScheme: '/Physics MCQ PP/5054_w23_ms_12.pdf',
                year: 2023,
                session: 'Winter',
                title: '2023 O Level Winter Paper 12',
                code: '5054',
                paperNumber: 1
            },
            // 2023 Summer Papers
            'physics-p1-s23-11': {
                questionPaper: '/Physics MCQ PP/5054_s23_qp_11.pdf',
                markingScheme: '/Physics MCQ PP/5054_s23_ms_11.pdf',
                year: 2023,
                session: 'Summer',
                title: '2023 O Level Summer Paper 11',
                code: '5054',
                paperNumber: 1
            },
            'physics-p1-s23-12': {
                questionPaper: '/Physics MCQ PP/5054_s23_qp_12.pdf',
                markingScheme: '/Physics MCQ PP/5054_s23_ms_12.pdf',
                year: 2023,
                session: 'Summer',
                title: '2023 O Level Summer Paper 12',
                code: '5054',
                paperNumber: 1
            },
            // 2022 Winter Papers
            'physics-p1-w22-11': {
                questionPaper: '/Physics MCQ PP/5054_w22_qp_11.pdf',
                markingScheme: '/Physics MCQ PP/5054_w22_ms_11.pdf',
                year: 2022,
                session: 'Winter',
                title: '2022 O Level Winter Paper 11',
                code: '5054',
                paperNumber: 1
            },
            'physics-p1-w22-12': {
                questionPaper: '/Physics MCQ PP/5054_w22_qp_12.pdf',
                markingScheme: '/Physics MCQ PP/5054_w22_ms_12.pdf',
                year: 2022,
                session: 'Winter',
                title: '2022 O Level Winter Paper 12',
                code: '5054',
                paperNumber: 1
            },
            // 2022 Summer Papers
            'physics-p1-s22-11': {
                questionPaper: '/Physics MCQ PP/5054_s22_qp_11.pdf',
                markingScheme: '/Physics MCQ PP/5054_s22_ms_11.pdf',
                year: 2022,
                session: 'Summer',
                title: '2022 O Level Summer Paper 11',
                code: '5054',
                paperNumber: 1
            },
            'physics-p1-s22-12': {
                questionPaper: '/Physics MCQ PP/5054_s22_qp_12.pdf',
                markingScheme: '/Physics MCQ PP/5054_s22_ms_12.pdf',
                year: 2022,
                session: 'Summer',
                title: '2022 O Level Summer Paper 12',
                code: '5054',
                paperNumber: 1
            },
            // 2021 Summer Papers
            'physics-p1-s21-11': {
                questionPaper: '/Physics MCQ PP/5054_s21_qp_11.pdf',
                markingScheme: '/Physics MCQ PP/5054_s21_ms_11.pdf',
                year: 2021,
                session: 'Summer',
                title: '2021 O Level Summer Paper 11',
                code: '5054',
                paperNumber: 1
            },
            'physics-p1-s21-12': {
                questionPaper: '/Physics MCQ PP/5054_s21_qp_12.pdf',
                markingScheme: '/Physics MCQ PP/5054_s21_ms_12.pdf',
                year: 2021,
                session: 'Summer',
                title: '2021 O Level Summer Paper 12',
                code: '5054',
                paperNumber: 1
            },
            // 2021 Winter Papers
            'physics-p1-w21-11': {
                questionPaper: '/Physics MCQ PP/5054_w21_qp_11.pdf',
                markingScheme: '/Physics MCQ PP/5054_w21_ms_11.pdf',
                year: 2021,
                session: 'Winter',
                title: '2021 O Level Winter Paper 11',
                code: '5054',
                paperNumber: 1
            },
            'physics-p1-w21-12': {
                questionPaper: '/Physics MCQ PP/5054_w21_qp_12.pdf',
                markingScheme: '/Physics MCQ PP/5054_w21_ms_12.pdf',
                year: 2021,
                session: 'Winter',
                title: '2021 O Level Winter Paper 12',
                code: '5054',
                paperNumber: 1
            },
            // 2020 Summer Papers
            'physics-p1-s20-11': {
                questionPaper: '/Physics MCQ PP/5054_s20_qp_11.pdf',
                markingScheme: '/Physics MCQ PP/5054_s20_ms_11.pdf',
                year: 2020,
                session: 'Summer',
                title: '2020 O Level Summer Paper 11',
                code: '5054',
                paperNumber: 1
            },
            'physics-p1-s20-12': {
                questionPaper: '/Physics MCQ PP/5054_s20_qp_12.pdf',
                markingScheme: '/Physics MCQ PP/5054_s20_ms_12.pdf',
                year: 2020,
                session: 'Summer',
                title: '2020 O Level Summer Paper 12',
                code: '5054',
                paperNumber: 1
            },
            // 2020 Winter Papers
            'physics-p1-w20-11': {
                questionPaper: '/Physics MCQ PP/5054_w20_qp_11.pdf',
                markingScheme: '/Physics MCQ PP/5054_w20_ms_11.pdf',
                year: 2020,
                session: 'Winter',
                title: '2020 O Level Winter Paper 11',
                code: '5054',
                paperNumber: 1
            },
            'physics-p1-w20-12': {
                questionPaper: '/Physics MCQ PP/5054_w20_qp_12.pdf',
                markingScheme: '/Physics MCQ PP/5054_w20_ms_12.pdf',
                year: 2020,
                session: 'Winter',
                title: '2020 O Level Winter Paper 12',
                code: '5054',
                paperNumber: 1
            },
            // 2019 Summer Papers
            'physics-p1-s19-11': {
                questionPaper: '/Physics MCQ PP/5054_s19_qp_11.pdf',
                markingScheme: '/Physics MCQ PP/5054_s19_ms_11.pdf',
                year: 2019,
                session: 'Summer',
                title: '2019 O Level Summer Paper 11',
                code: '5054',
                paperNumber: 1
            },
            'physics-p1-s19-12': {
                questionPaper: '/Physics MCQ PP/5054_s19_qp_12.pdf',
                markingScheme: '/Physics MCQ PP/5054_s19_ms_12.pdf',
                year: 2019,
                session: 'Summer',
                title: '2019 O Level Summer Paper 12',
                code: '5054',
                paperNumber: 1
            },
            // 2019 Winter Papers
            'physics-p1-w19-11': {
                questionPaper: '/Physics MCQ PP/5054_w19_qp_11.pdf',
                markingScheme: '/Physics MCQ PP/5054_w19_ms_11.pdf',
                year: 2019,
                session: 'Winter',
                title: '2019 O Level Winter Paper 11',
                code: '5054',
                paperNumber: 1
            },
            'physics-p1-w19-12': {
                questionPaper: '/Physics MCQ PP/5054_w19_qp_12.pdf',
                markingScheme: '/Physics MCQ PP/5054_w19_ms_12.pdf',
                year: 2019,
                session: 'Winter',
                title: '2019 O Level Winter Paper 12',
                code: '5054',
                paperNumber: 1
            },
            // 2018 Summer Papers
            'physics-p1-s18-11': {
                questionPaper: '/Physics MCQ PP/5054_s18_qp_11.pdf',
                markingScheme: '/Physics MCQ PP/5054_s18_ms_11.pdf',
                year: 2018,
                session: 'Summer',
                title: '2018 O Level Summer Paper 11',
                code: '5054',
                paperNumber: 1
            },
            'physics-p1-s18-12': {
                questionPaper: '/Physics MCQ PP/5054_s18_qp_12.pdf',
                markingScheme: '/Physics MCQ PP/5054_s18_ms_12.pdf',
                year: 2018,
                session: 'Summer',
                title: '2018 O Level Summer Paper 12',
                code: '5054',
                paperNumber: 1
            },
            // 2018 Winter Papers
            'physics-p1-w18-11': {
                questionPaper: '/Physics MCQ PP/5054_w18_qp_11.pdf',
                markingScheme: '/Physics MCQ PP/5054_w18_ms_11.pdf',
                year: 2018,
                session: 'Winter',
                title: '2018 O Level Winter Paper 11',
                code: '5054',
                paperNumber: 1
            },
            'physics-p1-w18-12': {
                questionPaper: '/Physics MCQ PP/5054_w18_qp_12.pdf',
                markingScheme: '/Physics MCQ PP/5054_w18_ms_12.pdf',
                year: 2018,
                session: 'Winter',
                title: '2018 O Level Winter Paper 12',
                code: '5054',
                paperNumber: 1
            }
        };
        
        // Real marking schemes for Physics Paper 1 (MCQ)
        this.realMarkingSchemes = {
            // 2025 Summer Papers
            'physics-p1-s25-11': {
                1: 'D', 2: 'B', 3: 'D', 4: 'B', 5: 'B', 6: 'D', 7: 'A', 8: 'C', 9: 'C', 10: 'A',
                11: 'C', 12: 'C', 13: 'A', 14: 'C', 15: 'A', 16: 'C', 17: 'C', 18: 'B', 19: 'B', 20: 'B',
                21: 'C', 22: 'B', 23: 'C', 24: 'D', 25: 'A', 26: 'A', 27: 'A', 28: 'B', 29: 'C', 30: 'D',
                31: 'C', 32: 'C', 33: 'C', 34: 'B', 35: 'B', 36: 'D', 37: 'A', 38: 'B', 39: 'B', 40: 'C'
            },
            'physics-p1-s25-12': {
                1: 'B', 2: 'D', 3: 'D', 4: 'B', 5: 'A', 6: 'D', 7: 'D', 8: 'C', 9: 'A', 10: 'C',
                11: 'A', 12: 'D', 13: 'D', 14: 'B', 15: 'D', 16: 'A', 17: 'B', 18: 'C', 19: 'C', 20: 'D',
                21: 'D', 22: 'D', 23: 'C', 24: 'B', 25: 'B', 26: 'A', 27: 'B', 28: 'B', 29: 'B', 30: 'A',
                31: 'C', 32: 'A', 33: 'C', 34: 'A', 35: 'C', 36: 'B', 37: 'D', 38: 'C', 39: 'D', 40: 'C'
            },
            // 2024 Winter Papers
            'physics-p1-w24-11': {
                1: 'B', 2: 'A', 3: 'C', 4: 'B', 5: 'C', 6: 'D', 7: 'B', 8: 'B', 9: 'A', 10: 'A',
                11: 'B', 12: 'D', 13: 'A', 14: 'C', 15: 'B', 16: 'C', 17: 'B', 18: 'B', 19: 'C', 20: 'C',
                21: 'A', 22: 'C', 23: 'C', 24: 'B', 25: 'D', 26: 'A', 27: 'D', 28: 'A', 29: 'C', 30: 'B',
                31: 'C', 32: 'C', 33: 'C', 34: 'B', 35: 'C', 36: 'B', 37: 'A', 38: 'C', 39: 'C', 40: 'C'
            },
            'physics-p1-w24-12': {
                1: 'C', 2: 'A', 3: 'A', 4: 'B', 5: 'A', 6: 'D', 7: 'D', 8: 'A', 9: 'C', 10: 'A',
                11: 'A', 12: 'C', 13: 'C', 14: 'C', 15: 'D', 16: 'C', 17: 'C', 18: 'B', 19: 'C', 20: 'B',
                21: 'A', 22: 'C', 23: 'D', 24: 'A', 25: 'C', 26: 'B', 27: 'D', 28: 'A', 29: 'D', 30: 'C',
                31: 'D', 32: 'B', 33: 'A', 34: 'D', 35: 'D', 36: 'A', 37: 'D', 38: 'C', 39: 'C', 40: 'C'
            },
            // 2024 Summer Papers
            'physics-p1-s24-11': {
                1: 'C', 2: 'B', 3: 'A', 4: 'A', 5: 'C', 6: 'D', 7: 'D', 8: 'A', 9: 'C', 10: 'B',
                11: 'C', 12: 'C', 13: 'D', 14: 'D', 15: 'A', 16: 'C', 17: 'B', 18: 'D', 19: 'D', 20: 'C',
                21: 'D', 22: 'B', 23: 'B', 24: 'A', 25: 'B', 26: 'B', 27: 'A', 28: 'B', 29: 'C', 30: 'B',
                31: 'B', 32: 'B', 33: 'D', 34: 'D', 35: 'C', 36: 'B', 37: 'D', 38: 'C', 39: 'B', 40: 'B'
            },
            'physics-p1-s24-12': {
                1: 'C', 2: 'A', 3: 'A', 4: 'B', 5: 'A', 6: 'D', 7: 'C', 8: 'B', 9: 'C', 10: 'D',
                11: 'D', 12: 'C', 13: 'A', 14: 'B', 15: 'A', 16: 'D', 17: 'C', 18: 'C', 19: 'B', 20: 'A',
                21: 'C', 22: 'A', 23: 'D', 24: 'A', 25: 'A', 26: 'C', 27: 'D', 28: 'C', 29: 'A', 30: 'C',
                31: 'B', 32: 'A', 33: 'C', 34: 'C', 35: 'D', 36: 'C', 37: 'B', 38: 'C', 39: 'A', 40: 'C'
            },
            // 2023 Winter Papers
            'physics-p1-w23-11': {
                1: 'D', 2: 'C', 3: 'B', 4: 'A', 5: 'B', 6: 'D', 7: 'C', 8: 'A', 9: 'D', 10: 'A',
                11: 'D', 12: 'C', 13: 'B', 14: 'B', 15: 'D', 16: 'D', 17: 'A', 18: 'D', 19: 'D', 20: 'C',
                21: 'C', 22: 'C', 23: 'B', 24: 'A', 25: 'C', 26: 'C', 27: 'B', 28: 'B', 29: 'A', 30: 'A',
                31: 'C', 32: 'B', 33: 'D', 34: 'D', 35: 'C', 36: 'C', 37: 'D', 38: 'B', 39: 'B', 40: 'B'
            },
            'physics-p1-w23-12': {
                1: 'B', 2: 'D', 3: 'D', 4: 'D', 5: 'A', 6: 'C', 7: 'B', 8: 'B', 9: 'A', 10: 'B',
                11: 'D', 12: 'A', 13: 'A', 14: 'B', 15: 'D', 16: 'A', 17: 'D', 18: 'C', 19: 'A', 20: 'B',
                21: 'B', 22: 'D', 23: 'C', 24: 'A', 25: 'A', 26: 'A', 27: 'D', 28: 'D', 29: 'B', 30: 'C',
                31: 'B', 32: 'C', 33: 'A', 34: 'A', 35: 'A', 36: 'C', 37: 'B', 38: 'C', 39: 'B', 40: 'B'
            },
            // 2023 Summer Papers
            'physics-p1-s23-11': {
                1: 'B', 2: 'A', 3: 'A', 4: 'B', 5: 'C', 6: 'B', 7: 'C', 8: 'B', 9: 'D', 10: 'A',
                11: 'B', 12: 'A', 13: 'C', 14: 'C', 15: 'B', 16: 'A', 17: 'B', 18: 'D', 19: 'B', 20: 'C',
                21: 'C', 22: 'C', 23: 'A', 24: 'A', 25: 'D', 26: 'A', 27: 'A', 28: 'A', 29: 'A', 30: 'C',
                31: 'A', 32: 'D', 33: 'B', 34: 'A', 35: 'C', 36: 'A', 37: 'A', 38: 'D', 39: 'B', 40: 'D'
            },
            'physics-p1-s23-12': {
                1: 'D', 2: 'D', 3: 'C', 4: 'A', 5: 'D', 6: 'B', 7: 'B', 8: 'C', 9: 'C', 10: 'A',
                11: 'A', 12: 'B', 13: 'A', 14: 'C', 15: 'B', 16: 'B', 17: 'D', 18: 'A', 19: 'B', 20: 'C',
                21: 'C', 22: 'B', 23: 'D', 24: 'D', 25: 'D', 26: 'A', 27: 'D', 28: 'C', 29: 'B', 30: 'B',
                31: 'A', 32: 'C', 33: 'D', 34: 'A', 35: 'B', 36: 'C', 37: 'C', 38: 'D', 39: 'A', 40: 'D'
            },
            // 2022 Winter Papers
            'physics-p1-w22-11': {
                1: 'B', 2: 'C', 3: 'C', 4: 'C', 5: 'A', 6: 'B', 7: 'A', 8: 'D', 9: 'A', 10: 'D',
                11: 'B', 12: 'B', 13: 'C', 14: 'A', 15: 'B', 16: 'D', 17: 'B', 18: 'D', 19: 'C', 20: 'A',
                21: 'D', 22: 'A', 23: 'D', 24: 'C', 25: 'C', 26: 'C', 27: 'A', 28: 'D', 29: 'C', 30: 'A',
                31: 'D', 32: 'B', 33: 'A', 34: 'B', 35: 'B', 36: 'A', 37: 'D', 38: 'D', 39: 'C', 40: 'C'
            },
            'physics-p1-w22-12': {
                1: 'B', 2: 'D', 3: 'D', 4: 'C', 5: 'D', 6: 'A', 7: 'A', 8: 'C', 9: 'A', 10: 'D',
                11: 'D', 12: 'B', 13: 'B', 14: 'C', 15: 'C', 16: 'B', 17: 'A', 18: 'D', 19: 'B', 20: 'C',
                21: 'A', 22: 'C', 23: 'A', 24: 'B', 25: 'D', 26: 'B', 27: 'B', 28: 'C', 29: 'A', 30: 'C',
                31: 'C', 32: 'B', 33: 'D', 34: 'B', 35: 'C', 36: 'A', 37: 'A', 38: 'D', 39: 'A', 40: 'C'
            },
            // 2022 Summer Papers
            'physics-p1-s22-11': {
                1: 'B', 2: 'C', 3: 'A', 4: 'B', 5: 'D', 6: 'C', 7: 'A', 8: 'D', 9: 'A', 10: 'A',
                11: 'A', 12: 'D', 13: 'B', 14: 'C', 15: 'C', 16: 'B', 17: 'A', 18: 'A', 19: 'D', 20: 'B',
                21: 'B', 22: 'C', 23: 'C', 24: 'B', 25: 'D', 26: 'A', 27: 'C', 28: 'A', 29: 'C', 30: 'D',
                31: 'B', 32: 'D', 33: 'D', 34: 'C', 35: 'A', 36: 'C', 37: 'C', 38: 'D', 39: 'D', 40: 'A'
            },
            'physics-p1-s22-12': {
                1: 'C', 2: 'B', 3: 'B', 4: 'D', 5: 'A', 6: 'C', 7: 'B', 8: 'B', 9: 'C', 10: 'C',
                11: 'D', 12: 'C', 13: 'A', 14: 'A', 15: 'B', 16: 'C', 17: 'A', 18: 'C', 19: 'B', 20: 'B',
                21: 'D', 22: 'B', 23: 'C', 24: 'D', 25: 'B', 26: 'B', 27: 'A', 28: 'B', 29: 'A', 30: 'C',
                31: 'A', 32: 'B', 33: 'C', 34: 'D', 35: 'D', 36: 'C', 37: 'C', 38: 'D', 39: 'C', 40: 'D'
            },
            // 2021 Winter Papers
            'physics-p1-w21-11': {
                1: 'B', 2: 'A', 3: 'A', 4: 'D', 5: 'C', 6: 'C', 7: 'B', 8: 'C', 9: 'B', 10: 'B',
                11: 'A', 12: 'D', 13: 'B', 14: 'B', 15: 'A', 16: 'C', 17: 'A', 18: 'B', 19: 'B', 20: 'D',
                21: 'D', 22: 'A', 23: 'D', 24: 'B', 25: 'D', 26: 'C', 27: 'B', 28: 'B', 29: 'D', 30: 'A',
                31: 'D', 32: 'C', 33: 'C', 34: 'C', 35: 'A', 36: 'C', 37: 'D', 38: 'D', 39: 'C', 40: 'A'
            },
            'physics-p1-w21-12': {
                1: 'C', 2: 'B', 3: 'B', 4: 'D', 5: 'D', 6: 'C', 7: 'A', 8: 'D', 9: 'B', 10: 'D',
                11: 'B', 12: 'C', 13: 'A', 14: 'D', 15: 'B', 16: 'B', 17: 'B', 18: 'D', 19: 'B', 20: 'D',
                21: 'B', 22: 'B', 23: 'C', 24: 'D', 25: 'A', 26: 'D', 27: 'C', 28: 'B', 29: 'C', 30: 'A',
                31: 'C', 32: 'A', 33: 'B', 34: 'C', 35: 'A', 36: 'B', 37: 'C', 38: 'A', 39: 'A', 40: 'C'
            },
            // 2021 Summer Papers
            'physics-p1-s21-11': {
                1: 'C', 2: 'D', 3: 'D', 4: 'C', 5: 'D', 6: 'D', 7: 'A', 8: 'C', 9: 'B', 10: 'A',
                11: 'B', 12: 'C', 13: 'A', 14: 'A', 15: 'D', 16: 'B', 17: 'D', 18: 'B', 19: 'A', 20: 'A',
                21: 'B', 22: 'D', 23: 'D', 24: 'C', 25: 'B', 26: 'C', 27: 'A', 28: 'C', 29: 'A', 30: 'C',
                31: 'C', 32: 'A', 33: 'B', 34: 'D', 35: 'D', 36: 'D', 37: 'C', 38: 'B', 39: 'D', 40: 'D'
            },
            'physics-p1-s21-12': {
                1: 'D', 2: 'C', 3: 'A', 4: 'D', 5: 'A', 6: 'D', 7: 'C', 8: 'B', 9: 'C', 10: 'B',
                11: 'B', 12: 'B', 13: 'D', 14: 'B', 15: 'A', 16: 'D', 17: 'D', 18: 'C', 19: 'C', 20: 'B',
                21: 'C', 22: 'C', 23: 'C', 24: 'D', 25: 'A', 26: 'B', 27: 'D', 28: 'B', 29: 'B', 30: 'C',
                31: 'C', 32: 'B', 33: 'A', 34: 'A', 35: 'C', 36: 'A', 37: 'C', 38: 'D', 39: 'B', 40: 'D'
            },
            // 2020 Winter Papers
            'physics-p1-w20-11': {
                1: 'A', 2: 'A', 3: 'D', 4: 'D', 5: 'B', 6: 'A', 7: 'B', 8: 'D', 9: 'B', 10: 'C',
                11: 'D', 12: 'B', 13: 'A', 14: 'B', 15: 'A', 16: 'D', 17: 'B', 18: 'B', 19: 'C', 20: 'B',
                21: 'C', 22: 'A', 23: 'C', 24: 'C', 25: 'C', 26: 'D', 27: 'B', 28: 'C', 29: 'C', 30: 'C',
                31: 'D', 32: 'D', 33: 'A', 34: 'B', 35: 'C', 36: 'D', 37: 'D', 38: 'C', 39: 'D', 40: 'C'
            },
            'physics-p1-w20-12': {
                1: 'A', 2: 'A', 3: 'C', 4: 'A', 5: 'D', 6: 'B', 7: 'A', 8: 'D', 9: 'B', 10: 'D',
                11: 'B', 12: 'C', 13: 'A', 14: 'A', 15: 'B', 16: 'D', 17: 'A', 18: 'B', 19: 'A', 20: 'C',
                21: 'C', 22: 'C', 23: 'D', 24: 'B', 25: 'B', 26: 'D', 27: 'D', 28: 'B', 29: 'C', 30: 'B',
                31: 'D', 32: 'C', 33: 'D', 34: 'B', 35: 'D', 36: 'D', 37: 'A', 38: 'C', 39: 'C', 40: 'B'
            },
            // 2020 Summer Papers
            'physics-p1-s20-11': {
                1: 'A', 2: 'C', 3: 'C', 4: 'A', 5: 'C', 6: 'D', 7: 'A', 8: 'C', 9: 'D', 10: 'B',
                11: 'D', 12: 'C', 13: 'C', 14: 'D', 15: 'B', 16: 'D', 17: 'B', 18: 'D', 19: 'A', 20: 'B',
                21: 'C', 22: 'B', 23: 'D', 24: 'A', 25: 'C', 26: 'A', 27: 'C', 28: 'D', 29: 'B', 30: 'B',
                31: 'B', 32: 'D', 33: 'D', 34: 'D', 35: 'A', 36: 'B', 37: 'B', 38: 'A', 39: 'B', 40: 'A'
            },
            'physics-p1-s20-12': {
                1: 'A', 2: 'A', 3: 'C', 4: 'B', 5: 'B', 6: 'A', 7: 'C', 8: 'A', 9: 'B', 10: 'A',
                11: 'D', 12: 'C', 13: 'D', 14: 'D', 15: 'A', 16: 'C', 17: 'C', 18: 'D', 19: 'A', 20: 'D',
                21: 'B', 22: 'C', 23: 'A', 24: 'C', 25: 'D', 26: 'A', 27: 'A', 28: 'A', 29: 'B', 30: 'C',
                31: 'C', 32: 'A', 33: 'D', 34: 'B', 35: 'D', 36: 'A', 37: 'C', 38: 'C', 39: 'C', 40: 'B'
            },
            // 2019 Winter Papers
            'physics-p1-w19-11': {
                1: 'C', 2: 'C', 3: 'D', 4: 'B', 5: 'D', 6: 'B', 7: 'B', 8: 'D', 9: 'C', 10: 'D',
                11: 'C', 12: 'D', 13: 'D', 14: 'A', 15: 'A', 16: 'C', 17: 'A', 18: 'D', 19: 'C', 20: 'B',
                21: 'D', 22: 'B', 23: 'D', 24: 'B', 25: 'B', 26: 'D', 27: 'A', 28: 'C', 29: 'A', 30: 'B',
                31: 'C', 32: 'B', 33: 'A', 34: 'B', 35: 'A', 36: 'A', 37: 'B', 38: 'C', 39: 'C', 40: 'D'
            },
            'physics-p1-w19-12': {
                1: 'B', 2: 'C', 3: 'B', 4: 'D', 5: 'C', 6: 'D', 7: 'B', 8: 'C', 9: 'D', 10: 'D',
                11: 'D', 12: 'A', 13: 'C', 14: 'D', 15: 'D', 16: 'C', 17: 'B', 18: 'C', 19: 'A', 20: 'A',
                21: 'C', 22: 'A', 23: 'D', 24: 'D', 25: 'A', 26: 'C', 27: 'C', 28: 'D', 29: 'B', 30: 'B',
                31: 'C', 32: 'B', 33: 'B', 34: 'A', 35: 'B', 36: 'B', 37: 'B', 38: 'A', 39: 'C', 40: 'B'
            },
            // 2019 Summer Papers
            'physics-p1-s19-11': {
                1: 'D', 2: 'C', 3: 'B', 4: 'C', 5: 'B', 6: 'A', 7: 'D', 8: 'C', 9: 'A', 10: 'B',
                11: 'D', 12: 'A', 13: 'A', 14: 'A', 15: 'B', 16: 'D', 17: 'D', 18: 'B', 19: 'C', 20: 'D',
                21: 'C', 22: 'B', 23: 'C', 24: 'D', 25: 'C', 26: 'D', 27: 'B', 28: 'B', 29: 'C', 30: 'D',
                31: 'B', 32: 'D', 33: 'D', 34: 'A', 35: 'D', 36: 'C', 37: 'D', 38: 'C', 39: 'A', 40: 'C'
            },
            'physics-p1-s19-12': {
                1: 'B', 2: 'A', 3: 'D', 4: 'D', 5: 'B', 6: 'D', 7: 'C', 8: 'A', 9: 'C', 10: 'A',
                11: 'B', 12: 'A', 13: 'B', 14: 'A', 15: 'C', 16: 'D', 17: 'B', 18: 'B', 19: 'B', 20: 'C',
                21: 'D', 22: 'C', 23: 'D', 24: 'B', 25: 'A', 26: 'C', 27: 'B', 28: 'B', 29: 'C', 30: 'C',
                31: 'B', 32: 'D', 33: 'B', 34: 'B', 35: 'D', 36: 'C', 37: 'B', 38: 'C', 39: 'A', 40: 'C'
            },
            // 2018 Winter Papers
            'physics-p1-w18-11': {
                1: 'B', 2: 'A', 3: 'C', 4: 'B', 5: 'B', 6: 'C', 7: 'C', 8: 'A', 9: 'B', 10: 'B',
                11: 'C', 12: 'D', 13: 'D', 14: 'C', 15: 'D', 16: 'A', 17: 'B', 18: 'B', 19: 'A', 20: 'A',
                21: 'C', 22: 'C', 23: 'D', 24: 'B', 25: 'D', 26: 'C', 27: 'A', 28: 'D', 29: 'D', 30: 'B',
                31: 'A', 32: 'A', 33: 'C', 34: 'A', 35: 'B', 36: 'A', 37: 'C', 38: 'D', 39: 'B', 40: 'A'
            },
            'physics-p1-w18-12': {
                1: 'C', 2: 'A', 3: 'B', 4: 'B', 5: 'A', 6: 'D', 7: 'C', 8: 'D', 9: 'B', 10: 'A',
                11: 'D', 12: 'C', 13: 'D', 14: 'B', 15: 'B', 16: 'C', 17: 'A', 18: 'D', 19: 'C', 20: 'C',
                21: 'B', 22: 'C', 23: 'A', 24: 'A', 25: 'D', 26: 'C', 27: 'D', 28: 'B', 29: 'D', 30: 'D',
                31: 'D', 32: 'C', 33: 'A', 34: 'C', 35: 'D', 36: 'A', 37: 'B', 38: 'C', 39: 'D', 40: 'B'
            },
            // 2018 Summer Papers
            'physics-p1-s18-11': {
                1: 'A', 2: 'B', 3: 'D', 4: 'C', 5: 'C', 6: 'A', 7: 'B', 8: 'D', 9: 'C', 10: 'B',
                11: 'B', 12: 'B', 13: 'A', 14: 'D', 15: 'C', 16: 'C', 17: 'B', 18: 'C', 19: 'A', 20: 'A',
                21: 'A', 22: 'B', 23: 'C', 24: 'D', 25: 'D', 26: 'A', 27: 'A', 28: 'C', 29: 'D', 30: 'A',
                31: 'D', 32: 'B', 33: 'D', 34: 'B', 35: 'B', 36: 'B', 37: 'C', 38: 'B', 39: 'C', 40: 'C'
            },
            'physics-p1-s18-12': {
                1: 'C', 2: 'B', 3: 'C', 4: 'A', 5: 'D', 6: 'A', 7: 'D', 8: 'B', 9: 'B', 10: 'B',
                11: 'D', 12: 'D', 13: 'B', 14: 'A', 15: 'A', 16: 'D', 17: 'C', 18: 'C', 19: 'D', 20: 'C',
                21: 'A', 22: 'C', 23: 'B', 24: 'C', 25: 'A', 26: 'C', 27: 'B', 28: 'D', 29: 'B', 30: 'D',
                31: 'A', 32: 'C', 33: 'A', 34: 'A', 35: 'C', 36: 'D', 37: 'D', 38: 'B', 39: 'C', 40: 'C'
            }
        };
    }

    // Method to add additional papers (for extending the collection)
    addPapers(papersData, markingSchemesData) {
        if (papersData) {
            this.papers = { ...this.papers, ...papersData };
        }
        if (markingSchemesData) {
            this.realMarkingSchemes = { ...this.realMarkingSchemes, ...markingSchemesData };
        }
    }

    getAvailablePapers(paperNumber = 1) {
        // Filter papers by paper number (1 or 2)
        const filteredPapers = Object.keys(this.papers)
            .filter(paperId => {
                const paper = this.papers[paperId];
                return paper.paperNumber === paperNumber;
            })
            .map(paperId => {
                const paper = this.papers[paperId];
                return {
                    id: paperId,
                    ...paper,
                    description: `Complete Physics ${paper.code} Paper ${paper.paperNumber} ${paper.title} with Marking Scheme`,
                    exists: true
                };
            })
            .sort((a, b) => {
                if (a.year !== b.year) return b.year - a.year;
                if (a.session !== b.session) return a.session === 'Summer' ? -1 : 1;
                return a.id.localeCompare(b.id);
            });
        
        return filteredPapers;
    }

    async loadPaperData(paperId) {
        const paper = this.papers[paperId];
        if (!paper) throw new Error(`Paper ${paperId} not found`);

        const realAnswers = this.realMarkingSchemes[paperId];
        if (!realAnswers) {
            throw new Error(`Marking scheme for ${paperId} not found`);
        }
        return this.createPaperData(paperId, paper, realAnswers);
    }

    createPaperData(paperId, paper, answers) {
        const markingScheme = {};
        
        // Physics Paper 1 has 40 MCQ questions (same as Chemistry)
        for (let i = 1; i <= 40; i++) {
            const topicInfo = this.getQuestionTopic(i);
            const correctAnswer = answers[i];
            
            if (!correctAnswer) {
                console.warn(`No answer found for question ${i} in paper ${paperId}`);
                continue;
            }
            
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
        // Physics O-Level 5054 Topic Mapping
        // Simplified mapping - can be enhanced based on actual syllabus
        const topicMapping = {
            1: { topic: "Motion", subtopic: "Speed and Velocity" },
            2: { topic: "Motion", subtopic: "Acceleration" },
            3: { topic: "Motion", subtopic: "Distance-Time Graphs" },
            4: { topic: "Motion", subtopic: "Velocity-Time Graphs" },
            5: { topic: "Forces", subtopic: "Types of Forces" },
            6: { topic: "Forces", subtopic: "Newton's Laws" },
            7: { topic: "Forces", subtopic: "Friction" },
            8: { topic: "Forces", subtopic: "Momentum" },
            9: { topic: "Energy", subtopic: "Kinetic Energy" },
            10: { topic: "Energy", subtopic: "Potential Energy" },
            11: { topic: "Energy", subtopic: "Energy Conservation" },
            12: { topic: "Energy", subtopic: "Work" },
            13: { topic: "Energy", subtopic: "Power" },
            14: { topic: "Thermal Physics", subtopic: "Temperature" },
            15: { topic: "Thermal Physics", subtopic: "Heat Transfer" },
            16: { topic: "Thermal Physics", subtopic: "Thermal Expansion" },
            17: { topic: "Waves", subtopic: "Wave Properties" },
            18: { topic: "Waves", subtopic: "Sound Waves" },
            19: { topic: "Waves", subtopic: "Electromagnetic Spectrum" },
            20: { topic: "Waves", subtopic: "Light" },
            21: { topic: "Electricity", subtopic: "Electric Current" },
            22: { topic: "Electricity", subtopic: "Voltage" },
            23: { topic: "Electricity", subtopic: "Resistance" },
            24: { topic: "Electricity", subtopic: "Ohm's Law" },
            25: { topic: "Electricity", subtopic: "Series Circuits" },
            26: { topic: "Electricity", subtopic: "Parallel Circuits" },
            27: { topic: "Electricity", subtopic: "Power in Circuits" },
            28: { topic: "Magnetism", subtopic: "Magnetic Fields" },
            29: { topic: "Magnetism", subtopic: "Electromagnetism" },
            30: { topic: "Magnetism", subtopic: "Electromagnetic Induction" },
            31: { topic: "Electronics", subtopic: "Semiconductors" },
            32: { topic: "Electronics", subtopic: "Diodes" },
            33: { topic: "Atoms and Radioactivity", subtopic: "Atomic Structure" },
            34: { topic: "Atoms and Radioactivity", subtopic: "Radioactivity" },
            35: { topic: "Atoms and Radioactivity", subtopic: "Half-Life" },
            36: { topic: "Astrophysics", subtopic: "Stars" },
            37: { topic: "Astrophysics", subtopic: "Solar System" },
            38: { topic: "Measurements", subtopic: "Units" },
            39: { topic: "Measurements", subtopic: "Measuring Instruments" },
            40: { topic: "General Physics", subtopic: "Mixed Topics" }
        };
        return topicMapping[questionNumber] || { topic: "General Physics", subtopic: "Mixed Topics" };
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
            const userAnswer = userAnswers[i];
            const correctAnswer = markingScheme[i]?.correct;
            
            if (!correctAnswer) {
                console.warn(`No correct answer found for question ${i}`);
                continue;
            }
            
            if (!userAnswer || userAnswer.trim() === '') {
                results.unanswered++;
                results.details[i] = {
                    status: 'unanswered',
                    userAnswer: '',
                    correctAnswer,
                    explanation: markingScheme[i]?.explanation || {}
                };
            } else if (userAnswer.toUpperCase() === correctAnswer.toUpperCase()) {
                results.correct++;
                results.details[i] = {
                    status: 'correct',
                    userAnswer: userAnswer.toUpperCase(),
                    correctAnswer,
                    explanation: markingScheme[i]?.explanation || {}
                };
            } else {
                results.incorrect++;
                results.details[i] = {
                    status: 'incorrect',
                    userAnswer: userAnswer.toUpperCase(),
                    correctAnswer,
                    explanation: markingScheme[i]?.explanation || {}
                };
            }
        }

        results.percentage = Math.round((results.correct / results.total) * 100);
        return results;
    }
}

export default PhysicsPDFProcessor;

