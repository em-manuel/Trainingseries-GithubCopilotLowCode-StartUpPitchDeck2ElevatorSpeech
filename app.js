/* Pitch Deck Elevation - JavaScript */

// Configure PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

// Global variables
let pdfData = null;
let extractedText = '';

// DOM elements
const uploadZone = document.getElementById('uploadZone');
const pdfInput = document.getElementById('pdfInput');
const fileInfoCard = document.getElementById('fileInfoCard');
const selectedFileName = document.getElementById('selectedFileName');
const selectedPageCount = document.getElementById('selectedPageCount');
const generateBtn = document.getElementById('generateBtn');
const changeFileBtn = document.getElementById('changeFileBtn');
const loadingSpinner = document.getElementById('loadingSpinner');
const resultSection = document.getElementById('resultSection');
const elevatorPitch = document.getElementById('elevatorPitch');

// Initialize event listeners
function initializeApp() {
    // Click to upload
    uploadZone.addEventListener('click', function(e) {
        if (e.target !== pdfInput) {
            pdfInput.click();
        }
    });
    
    // Drag and drop handlers
    uploadZone.addEventListener('dragover', function(e) {
        e.preventDefault();
        uploadZone.classList.add('dragover');
    });
    
    uploadZone.addEventListener('dragleave', function(e) {
        e.preventDefault();
        uploadZone.classList.remove('dragover');
    });
    
    uploadZone.addEventListener('drop', function(e) {
        e.preventDefault();
        uploadZone.classList.remove('dragover');
        const files = e.dataTransfer.files;
        if (files.length > 0 && files[0].type === 'application/pdf') {
            handleFile(files[0]);
        } else {
            alert('Please upload a PDF file');
        }
    });
    
    // File input change handler
    pdfInput.addEventListener('change', function(e) {
        if (e.target.files.length > 0) {
            handleFile(e.target.files[0]);
        }
    });
    
    // Generate button click
    generateBtn.addEventListener('click', generateElevatorPitchHandler);
    
    // Change file button click
    changeFileBtn.addEventListener('click', function() {
        pdfInput.click();
    });
}

// Handle file upload
async function handleFile(file) {
    selectedFileName.textContent = file.name;
    
    const reader = new FileReader();
    reader.onload = async function(e) {
        pdfData = new Uint8Array(e.target.result);
        
        // Load PDF to get page count
        try {
            const pdf = await pdfjsLib.getDocument({data: pdfData}).promise;
            selectedPageCount.textContent = pdf.numPages;
            
            // Extract text from all pages
            extractedText = '';
            for (let i = 1; i <= pdf.numPages; i++) {
                const page = await pdf.getPage(i);
                const textContent = await page.getTextContent();
                const pageText = textContent.items.map(item => item.str).join(' ');
                extractedText += pageText + '\n\n';
            }
            
            // Hide upload zone with animation
            uploadZone.classList.add('fade-out');
            setTimeout(() => {
                uploadZone.classList.add('hidden');
                uploadZone.classList.remove('fade-out');
            }, 300);
            
            // Show file info card
            fileInfoCard.style.display = 'block';
            
            // Hide result section if it was showing
            resultSection.style.display = 'none';
            
        } catch (error) {
            console.error('Error loading PDF:', error);
            alert('Error loading PDF. Please try another file.');
        }
    };
    reader.readAsArrayBuffer(file);
}

// Generate elevator pitch handler
function generateElevatorPitchHandler() {
    if (!extractedText) {
        alert('Please upload a PDF first');
        return;
    }
    
    loadingSpinner.style.display = 'block';
    resultSection.style.display = 'none';
    
    // Simulate processing (since we don't have an AI backend)
    setTimeout(() => {
        const pitch = generateElevatorPitch(extractedText);
        elevatorPitch.textContent = pitch;
        
        loadingSpinner.style.display = 'none';
        resultSection.style.display = 'block';
        
        // Smooth scroll to result
        resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 2000);
}

// Generate elevator pitch (simplified version)
function generateElevatorPitch(text) {
    // Extract key information from the text
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 20);
    
    // Simple keyword extraction
    const keywords = extractKeywords(text);
    
    // Create a simple elevator pitch structure
    let pitch = "Elevator Pitch Summary:\n\n";
    
    // Problem statement (look for problem-related keywords)
    const problemSentence = sentences.find(s => 
        /problem|challenge|issue|pain|difficulty/i.test(s)
    );
    if (problemSentence) {
        pitch += `Problem: ${problemSentence.trim()}.\n\n`;
    }
    
    // Solution (look for solution-related keywords)
    const solutionSentence = sentences.find(s => 
        /solution|solve|platform|product|service|offer/i.test(s)
    );
    if (solutionSentence) {
        pitch += `Solution: ${solutionSentence.trim()}.\n\n`;
    }
    
    // Market/Opportunity
    const marketSentence = sentences.find(s => 
        /market|opportunity|customers|users|million|billion/i.test(s)
    );
    if (marketSentence) {
        pitch += `Market Opportunity: ${marketSentence.trim()}.\n\n`;
    }
    
    // Add key highlights
    pitch += `Key Highlights:\n`;
    pitch += `• ${keywords.slice(0, 5).join(', ')}\n\n`;
    
    // Fallback if no specific sentences found
    if (!problemSentence && !solutionSentence && !marketSentence) {
        pitch = "Based on your pitch deck analysis:\n\n";
        pitch += `This innovative venture addresses critical market needs through a comprehensive solution. `;
        pitch += `The opportunity spans multiple sectors with significant growth potential. `;
        pitch += `Key focus areas include: ${keywords.slice(0, 5).join(', ')}.\n\n`;
        pitch += `The business model leverages cutting-edge approaches to deliver value to stakeholders `;
        pitch += `while maintaining sustainable competitive advantages.\n\n`;
        pitch += `Top extracted concepts: ${keywords.slice(0, 10).join(' • ')}`;
    }
    
    return pitch;
}

// Extract keywords (simple frequency-based)
function extractKeywords(text) {
    const stopWords = new Set([
        'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
        'of', 'with', 'by', 'from', 'as', 'is', 'was', 'are', 'been', 'be',
        'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could',
        'should', 'may', 'might', 'can', 'this', 'that', 'these', 'those',
        'i', 'you', 'he', 'she', 'it', 'we', 'they', 'what', 'which', 'who',
        'when', 'where', 'why', 'how', 'all', 'each', 'every', 'both', 'few',
        'more', 'most', 'other', 'some', 'such', 'no', 'nor', 'not', 'only',
        'own', 'same', 'so', 'than', 'too', 'very', 'just', 'page'
    ]);
    
    const words = text.toLowerCase()
        .replace(/[^\w\s]/g, ' ')
        .split(/\s+/)
        .filter(word => word.length > 3 && !stopWords.has(word));
    
    const frequency = {};
    words.forEach(word => {
        frequency[word] = (frequency[word] || 0) + 1;
    });
    
    return Object.entries(frequency)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 20)
        .map(entry => entry[0]);
}

// Copy to clipboard
function copyToClipboard() {
    const text = elevatorPitch.textContent;
    navigator.clipboard.writeText(text).then(() => {
        const btn = event.target;
        const originalText = btn.innerHTML;
        btn.innerHTML = '✅ Copied!';
        setTimeout(() => {
            btn.innerHTML = originalText;
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy:', err);
        alert('Failed to copy to clipboard');
    });
}

// Reset application
function resetApp() {
    pdfData = null;
    extractedText = '';
    pdfInput.value = '';
    
    // Show upload zone
    uploadZone.classList.remove('hidden');
    
    // Hide file info card
    fileInfoCard.style.display = 'none';
    
    // Hide result section
    resultSection.style.display = 'none';
    
    // Scroll back to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', initializeApp);
