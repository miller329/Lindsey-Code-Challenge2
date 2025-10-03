const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const resultsDiv = document.getElementById('results');
// poestrydb API base URL Const can't change the value

const API_BASE = 'https://poetrydb.org';
//eventlistener for search button for user interaction
searchBtn.addEventListener('click', () => {
    const query = searchInput.value.trim();
    if (!query) return;
    searchPoems(query);
    
});
//allows user to press enter key to search
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});
//async fetch function to get poems from API
async function searchPoems(query) {
    //query searches input from the API poetry db 
    resultsDiv.innerHTML = '<p>Searching...</p>';
    let urlTitle = `${API_BASE}/title/${encodeURIComponent(query)}`;
    let urlAuthor = `${API_BASE}/author/${encodeURIComponent(query)}`;
    // try block runs first if everything works if it doesn't then it catches the error expection
    try {
        let res = await fetch(urlTitle);
        let data = await res.json();
        // array of poems if found by title
        if (res.status === 200 && Array.isArray(data) && data.length > 0) {
            displayPoems(data);
            return;
        }
        if (data.status === 404 || !Array.isArray(data)) {
            // Try searching by author if no title found
            res = await fetch(urlAuthor);
            data = await res.json();
            if (res.status === 200 && Array.isArray(data) && data.length > 0) {
                displayPoems(data);
                return;
            }
            if (data.status === 404 || !Array.isArray(data)) {
                resultsDiv.innerHTML = '<p>No poems found.</p>';
                return;
            }
        }
        displayPoems(data);
    } catch (err) {
        resultsDiv.innerHTML = '<p>Error fetching poems. Please check your internet connection or try again later.</p>';
    }
}
//function to display poems in the results div in the public/app.js file
//takes the array of poems and creates HTML elements to show title, author, and lines to display on the web application
function displayPoems(poems) {
    //results div is cleared first before displaying new results
    resultsDiv.innerHTML = '';
    // iterates over each poem in the array
    poems.forEach(poem => {
        //creates a new div element for each poem
        const poemDiv = document.createElement('div');
        poemDiv.className = 'poem';
        // sets the inner HTML of the poem div adds poem title, poem author and poem
        poemDiv.innerHTML = `
            <div class="poem-title">${poem.title}</div>
            <div class="poem-author">by ${poem.author}</div>
            <div class="poem-lines">${poem.lines.join('<br>')}</div>
        `;
        // appends the poem div to the results
        resultsDiv.appendChild(poemDiv);
    });
}

const searchInput2 = document.getElementById('searchInput2');
const searchBtn2 = document.getElementById('searchBtn2');
const resultsDiv2 = document.getElementById('results2');

searchBtn2.addEventListener('click', () => {
    const query = searchInput2.value.trim();
    if (!query) return;
    searchPoems2(query);
});

searchInput2.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchBtn2.click();
    }
});

async function searchPoems2(query) {
    resultsDiv2.innerHTML = '<p>Searching...</p>';
    let urlAuthor = `${API_BASE}/author/${encodeURIComponent(query)}`;
    try {
        let res = await fetch(urlAuthor);
        let data = await res.json();
        if (res.status === 200 && Array.isArray(data) && data.length > 0) {
            displayPoems2(data);
            return;
        }
        resultsDiv2.innerHTML = '<p>No poems found.</p>';
    } catch (err) {
        resultsDiv2.innerHTML = '<p>Error fetching poems. Please check your internet connection or try again later.</p>';
    }
}

function displayPoems2(poems) {
    resultsDiv2.innerHTML = '';
    poems.forEach(poem => {
        const poemDiv = document.createElement('div');
        poemDiv.className = 'poem';
        poemDiv.innerHTML = `
            <div class="poem-title">${poem.title}</div>
            <div class="poem-author">by ${poem.author}</div>
            <div class="poem-lines">${poem.lines.join('<br>')}</div>
        `;
        resultsDiv2.appendChild(poemDiv);
    });
}
