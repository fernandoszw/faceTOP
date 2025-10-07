// Interações do feed Facebook

// ======= INTERAÇÕES DO HOME FACEBOOK =======

// Função auxiliar para selecionar
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

// --- CURTIR POSTS ---
$$('.like_icon').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (btn.classList.contains('liked')) {
      btn.classList.remove('liked');
      btn.querySelector('i').classList.replace('fa-solid', 'fa-regular');
    } else {
      btn.classList.add('liked');
      btn.querySelector('i').classList.replace('fa-regular', 'fa-solid');
    }
  });
});

// --- COMENTAR POSTS ---
$$('.comment_warpper .comment_search input').forEach((input) => {
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && input.value.trim() !== '') {
      e.preventDefault();
      const comment = document.createElement('div');
      comment.classList.add('comment-item');
      comment.innerHTML = `<strong>Você:</strong> ${input.value}`;
      input.closest('.friends_post').appendChild(comment);
      input.value = '';
    }
  });
});

// --- CRIAR POST NOVO ---
const postBtn = $('#post_button');
if (postBtn) {
  postBtn.addEventListener('click', () => {
    const input = $('#post_input');
    const text = input.value.trim();
    if (text !== '') {
      const post = document.createElement('div');
      post.classList.add('friends_post');
      post.innerHTML = `
        <div class="post_top">
          <img src="https://i.imgur.com/UPVxPjb.png" alt="profile">
          <div>
            <p>Você</p>
            <span>Agora mesmo</span>
          </div>
        </div>
        <div class="post_content">${text}</div>
        <div class="post_actions">
          <div class="like_icon"><i class="fa-regular fa-thumbs-up"></i>Curtir</div>
          <div class="like_icon"><i class="fa-regular fa-comment"></i>Comentar</div>
          <div class="like_icon"><i class="fa-regular fa-share"></i>Compartilhar</div>
        </div>`;
      $('.center').prepend(post);
      input.value = '';
    }
  });
}

// --- TROCAR MENU ATIVO ---
$$('#menu-center i').forEach((icon) => {
  icon.addEventListener('click', () => {
    $$('#menu-center i').forEach((i) => i.classList.remove('active'));
    icon.classList.add('active');
  });
});

// --- MOSTRAR/OCULTAR MENU LATERAL ---
const sidebarToggle = $('#sidebar-toggle');
if (sidebarToggle) {
  sidebarToggle.addEventListener('click', () => {
    const sidebar = $('.left');
    sidebar.classList.toggle('open');
  });
}


// Adicionar novo post
const addPostBtn = document.getElementById("addPostBtn");
const postInput = document.getElementById("postInput");
const feed = document.getElementById("feed");

addPostBtn.addEventListener("click", () => {
    const text = postInput.value.trim();
    if (text === "") return alert("Digite algo antes de postar!");
    
    const newPost = document.createElement("div");
    newPost.classList.add("friends_post");
    newPost.innerHTML = `
        <div class="friend_post_top">
            <div class="img_and_name">
                <img src="https://randomuser.me/api/portraits/men/75.jpg" alt="">
                <div class="friends_name">
                    <p class="friends_name">Fernando Souza</p>
                    <p class="time">Agora mesmo <i class="fas fa-globe-americas"></i></p>
                </div>
            </div>
        </div>
        <p style="padding:10px 15px;">${text}</p>
        <hr>
        <div class="like">
            <div class="like_icon"><i class="fas fa-thumbs-up"></i>Curtir</div>
            <div class="like_icon"><i class="fas fa-comment"></i>Comentar</div>
            <div class="like_icon"><i class="fas fa-share"></i>Compartilhar</div>
        </div>
    `;
    feed.prepend(newPost);
    postInput.value = "";
});

// Troca de menu ativo
document.querySelectorAll("nav .center i").forEach(icon => {
    icon.addEventListener("click", () => {
        document.querySelectorAll("nav .center i").forEach(i => i.classList.remove("active"));
        icon.classList.add("active");
    });
});

// Simulação de comentários
document.querySelectorAll(".comment_search input").forEach(input => {
    input.addEventListener("keypress", e => {
        if (e.key === "Enter" && input.value.trim() !== "") {
            alert(`Comentário enviado: ${input.value}`);
            input.value = "";
        }
    });
});

// Criar story
document.querySelector(".story_upload").addEventListener("click", () => {
    const nome = prompt("Nome do novo story:");
    if (!nome) return;
    const storyCard = document.createElement("div");
    storyCard.classList.add("story_card");
    storyCard.innerHTML = `
        <img src="https://picsum.photos/200/300?random=${Math.random()}" alt="Story">
        <div class="story_profile">
            <img src="https://randomuser.me/api/portraits/men/75.jpg" alt="">
            <div class="cricle"></div>
        </div>
        <div class="story_name"><p class="name">${nome}</p></div>
    `;
    document.querySelector(".top_box").appendChild(storyCard);
});
