const statusEl = document.getElementById("status");
const postsEl = document.getElementById("posts");

async function fetchPosts() {
      const controller = new AbortController();

      const timeout = setTimeout(() => {
        controller.abort();
      }, 8000);

      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts",
          { signal: controller.signal }
        );

        clearTimeout(timeout);

        if (!response.ok) {
          throw new Error(`Request failed (${response.status})`);
        }

        const posts = await response.json();

        posts.slice(0, 5).forEach(post => {
          const li = document.createElement("li");
          li.textContent = post.title;
          postsEl.appendChild(li);
        });

        statusEl.textContent = "";
      } catch (error) {
        clearTimeout(timeout);

        if (error.name === "AbortError") {
          statusEl.innerHTML =
            '<div class="error">The request took too long. Please try again.</div>';
        } else {
          statusEl.innerHTML =
            `<div class="error">Unable to load posts: ${error.message}</div>`;
        }
      }
    }

    fetchPosts();