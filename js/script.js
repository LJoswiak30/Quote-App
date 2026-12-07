/***********************
    Quote Array
 ***********************/

let quotes = [
    {
        quote:'It always seems impossible until its done', source: 'Nelson Mandela', citation: 'Long Walk to Freedom', year: 1990
    },
    {
        quote:'Don’t worry about being successful but work toward being significant', source: 'Oprah Winfrey', citation: 'Oprah Magazine Essay', year: 2013
    },
    {
        quote:'If you are not embarrassed by the first version of your product, you’ve launched too late.', source: 'Reid Hoffman', citation: ' Wall Street Journal Essay', year: 2011
    },
    {
        quote:'I have not failed. I’ve just found 10,000 ways that won’t work.', source: 'Thomas Edison', citation: 'EdEarly Variant (1910 Biography)', year: 1921
    },
    {
        quote:'It is not about ideas. It is about making ideas happen', source: 'Scott Belsky', citation: 'Making Ideas Happen', year: 1940
    },
    {
        quote:'Succes is a decision not a gift', source: 'Ben Bergeron', citation: 'Chasing Excellence', year: 2017
    },
    {
        quote:'The only limit to our realization of tomorrow is our doubts of today.', source: 'Franklin D. Roosevelt', citation: 'Franklin Delano Roosevelt Memorial', year: 'unknown'
    },
];

/****************************
    getRandomQuote Function
 ****************************/

    function getRandomQuote () {
        let randomNumber = Math.floor (Math.random()*quotes.length);
        let randomQuote = quotes[randomNumber];
        return randomQuote;
    }

/****************************
    printQuote Function
 ****************************/

    function printQuote () {
        let randomQuote = getRandomQuote();
        let quoteBox = document.getElementById("quote-box");
        let html = `<p class="quote"> ${randomQuote.quote}<p/>
                    <p class="source"> ${randomQuote.source}
                    <span class="citation: ${randomQuote.citation}</span>
                    `;
        if(randomQuote.year != 'unknown'){
            html += `<span class="year"> ${randomQuote.year}</span>`;
        }
        html += `</p>`;
        quoteBox.innerHTML = html;
        return document.body.style.backgroundColor=getColor();
    }

// Create random Color backgrounds on each click

    function getColor(){
        let r = Math.floor(Math.random()*256);
        let g = Math.floor(Math.random()*256);
        let b = Math.floor(Math.random()*256);

        let rgbColor = `rgb(${r}, ${g}, ${b})`
        return (rgbColor);
    }

// Create automatic timer for every 5 secs

    let timer = setInterval(printQuote, 5000);

document.getElementById('load-quote').addEventListener("click", printQuote, false);