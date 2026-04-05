// 1. STATE: Load existing data or start empty
let posts = JSON.parse(localStorage.getItem('social_posts')) || [];

// 2. CREATE: Add a new post
function createPost() {
    const input = document.getElementById('post-input');
    const text = input.value.trim();

    if (!text) return;

    const newPost = {
        id: Date.now(),
        content: text,
        timestamp: new Date().toLocaleString('en-AU', { 
            hour: '2-digit', 
            minute: '2-digit',
            day: 'numeric',
            month: 'short'
        }),
        likes: 0,
        isLiked: false
    };

    posts.unshift(newPost);
    saveAndRender();
    input.value = '';
}

// 3. LIKE: Toggle interaction
function toggleLike(id) {
    const post = posts.find(p => p.id === id);
    if (post) {
        post.isLiked = !post.isLiked;
        post.likes += post.isLiked ? 1 : -1;
        saveAndRender();
    }
}

// 4. DELETE: Remove post
function deletePost(id) {
    if(confirm("Permanently delete this post?")) {
        posts = posts.filter(p => p.id !== id);
        saveAndRender();
    }
}

// 5. UPDATE: Sync with LocalStorage and UI
function saveAndRender() {
    localStorage.setItem('social_posts', JSON.stringify(posts));
    renderFeed();
}

function renderFeed() {
    const feed = document.getElementById('feed');
    
    if (posts.length === 0) {
        feed.innerHTML = `<div class="text-center py-20 text-slate-400 font-600">No moments shared yet.</div>`;
        return;
    }

    feed.innerHTML = posts.map(post => `
        <div class="bg-white p-6 rounded-[2rem] shadow-md border border-slate-100 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div class="flex justify-between items-start mb-3">
                <span class="text-[10px] font-800 text-slate-400 uppercase tracking-widest">${post.timestamp}</span>
                <button onclick="deletePost(${post.id})" class="text-slate-300 hover:text-red-500 transition-colors px-2">✕</button>
            </div>
            
            <p class="text-slate-700 text-lg mb-5 leading-relaxed">${post.content}</p>
            
            <div class="flex items-center gap-4 pt-3 border-t border-slate-50">
                <button onclick="toggleLike(${post.id})" class="flex items-center gap-2 group">
                    <span class="text-xl transition-transform active:scale-125 ${post.isLiked ? 'text-red-500' : 'text-slate-300'}">
                        ${post.isLiked ? '❤️' : '🤍'}
                    </span>
                    <span class="text-sm font-700 ${post.isLiked ? 'text-slate-900' : 'text-slate-400'}">${post.likes}</span>
                </button>
            </div>
        </div>
    `).join('');
}

// Initial load
renderFeed();
