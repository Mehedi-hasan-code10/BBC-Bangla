const newsClickContainer = document.getElementById('click-news-display');
const countNews = document.getElementById('count-news');
let count = 0;


// 1st parent function
const catagorys = () => {
    fetch("https://news-api-fs.vercel.app/api/categories")
        .then(res => res.json())
        .then(data => {
            displayLoading(data.categories)

            if (data.categories.length > 0) {
                loadNews(data.categories[0].id);
            }
        })





}


// 2nd parent function

const loadNews = (id) => {
    fetch(`https://news-api-fs.vercel.app/api/categories/${id}`)
        .then(res => res.json())
        .then(data => {
            removeActiveClass()
            const clickedBtn = document.getElementById(`title-btn${id}`)
            clickedBtn.classList.add("active");
            loadNewsDisplay(data.articles)
        })
}


// active class remove
const removeActiveClass = () => {
    const titleButtons = document.querySelectorAll('.ACTIVE-BTN');
    titleButtons.forEach(btn => {
        btn.classList.remove('active');
    });
}




// first child function
const displayLoading = (categories) => {
    const newsTitle = document.getElementById('title-container');
    newsTitle.innerHTML = '';


    // .filter(category => category.id && category.title) // ফাঁকা object বাদ
    categories.forEach(category => {
        const titleDiv = document.createElement('div');
        titleDiv.innerHTML = `
            <p id="title-btn${category.id}" class="ACTIVE-BTN p-2 bg-red-500 text-white cursor-pointer m-1 rounded" 
               onclick="loadNews('${category.id}')">
               ${category.title}
            </p>
        `;
        newsTitle.appendChild(titleDiv);
    });
};



// 2nd child function
const loadNewsDisplay = (newss) => {
    const newsContainer = document.getElementById('news-container');
    newsContainer.innerHTML = '';

    newss.forEach(news => {

        const newsDiv = document.createElement('div');
        newsDiv.innerHTML = `
        <div class=" p-2 bg-[#ddd] m-1 rounded mt-2 flex flex-col justify-between h-[450px]">
        <h2 class="h2 text-2xl font-bold">${news.title}</h2>
       

        
        <img class="w-full h-[200px] mt-1 bg-cover" src="${news.image.srcset[0].url}">

        <p> ${news.time}</p>
        <button class="btn btn-secondary more-btn">Book Mark</button>
        </div>
        `
        newsContainer.appendChild(newsDiv)
    });

    document.querySelectorAll('.more-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const NTitle = e.target.parentNode.querySelector('h2').innerText;

            const newsTitle = document.createElement('div');

            newsTitle.style.display = 'flex';
            newsTitle.style.justifyContent = 'space-between';
            newsTitle.style.alignItems = 'center';
            newsTitle.style.border = '1px solid red';
            newsTitle.style.padding = '5px';
            newsTitle.style.marginTop = '5px';
       
            newsTitle.innerText = NTitle;


            const deletBtn = document.createElement('button');
            deletBtn.innerHTML = `
            <p class=" px-4 py-2 bg-[#ddd]"> delete <p/>
            
            `

            newsTitle.style.border="1px solid red"
            newsTitle.style.marginTop="5px"
            newsClickContainer.append(newsTitle)
            newsTitle.append(deletBtn)
            // newsClickContainer.append(deletBtn)
            deletBtn.addEventListener('click', () => {
                count = count - 1;
                countNews.innerText = count;
                
                newsTitle.remove()

              
            })
        })
    })

  
    
    

    document.querySelectorAll('.more-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            count = count + 1;
            countNews.innerText = count;
            
        })
    })


}



catagorys();
loadNews()
