const API_BASE = "https://jsonplaceholder.typicode.com/";

const destinationImages = [
    'images/destino1.webp',
    'images/destino2.webp',
    'images/destino3.webp',
    'images/destino4.webp',
];
async function loadAllData() {
    try {
        const [albums, posts, photos, comments] = await Promise.all([
            fetch(`${API_BASE}/albums?_limit=8`).then(r => r.json()),
            fetch(`${API_BASE}/posts?_limit=6`).then(r => r.json()),
            fetch(`${API_BASE}/photos?_limit=12`).then(r => r.json()),
            fetch(`${API_BASE}/comments?_limit=8`).then(r => r.json()),
        ]);
        renderDestinations(albums, photos);
        renderStories(posts);
        renderGallery(photos);
        renderComments(comments);
    } catch (error) {
        console.error("Error al cargar los datos:", error);
    }
}

function renderDestinations(albums, photos) {
    const container = document.getElementById('destinations');

    const html = albums.map((album, index) => {
        const imageUrl = destinationImages[index % destinationImages.length];
        const photoCount = Math.floor(Math.random() * 50) + 20;

        return `
            <div class="destination-card">
                <div class="destination-image">
                    <img src="${imageUrl}" alt="${album.title}">
                </div>
                <div class="destination-info">
                    <div class="destination-title">${album.title}</div>
                    <div class="destination-description">
                        Un destino mágico lleno de aventuras y experiencias únicas que te esperan. 
                        Descubre paisajes increíbles y cultura local.
                    </div>
                    <div class="destination-meta">
                        <span> Viajero #${album.userId}</span>
                        <span class="photos-count"> ${photoCount} fotos</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    container.innerHTML = html;
}

function renderStories(posts) {
    const container = document.getElementById('stories');

    const html = posts.map(post => {
        const fakeUsername = `viajero_${post.userId}`;
        const avatarLetter = fakeUsername.charAt(0).toLocaleUpperCase();

        return `
        <div class="story-card">
           <div class="story-header">
             <div class="user-avatar">${avatarLetter}</div>
             <div class="user-info">
             <h3>${fakeUsername}</h3>
             <p>Publicado hace ${Math.floor(Math.random() * 10) + 1}h</p>
             </div>
        </div>
                <div class="story-title">${post.title}</div>
                <div class="story-content">
                    ${post.body}
        </div>
        <div class="story-footer">
                    <div class="story-action"> Me gusta</div>
                    <div class="story-action"> Comentar</div>
                </div>
            </div>
         `;
    }).join('');
    container.innerHTML = html;
}

function renderGallery(photos) {
    const container = document.getElementById('gallery');

    const html = photos.map(photo => {
        return `
            <div class="gallery-item">
                <img src="${photo.url}" alt="${photo.title}">
                
                <div class="gallery-overlay">
                    ${photo.title.substring(0, 30)}...
                </div>
            </div>
        `;
    }).join('');

    container.innerHTML = html;
}
function renderComments(comments) {
    const container = document.getElementById('comments');

    const html = comments.map(comment => {
        return `
            <div class="comment">
                <div class="comment-header">
                    <span class="comment-author">${comment.email.split('@')[0]}</span>
                    <span class="comment-email">${comment.email}</span>
                </div>
                <div class="comment-title">${comment.name}</div>
                <div class="comment-body">
                    ${comment.body}
                </div>
            </div>
        `;
    }).join('');

    container.innerHTML = html;
}


loadAllData();