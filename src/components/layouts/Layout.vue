<script setup>

</script>
<template>
    <header>
        <h1 class="text-gradient">SmolGram</h1>
    </header>
    <main>
        <slot/>
    </main>
    <footer>
        <small>Created by</small>
        <a href="https://www.github.com/jamezmca" target="_blank">
            <img alt="pfp" src="https://images.unsplash.com/photo-1761835563595-630c9f52c67e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1964"/>
            <p>dhichiafis</p>
            <i class="fa fa-github" aria-hidden="true"></i>
        </a>
    </footer>

</template>
<style scoped>
 header,
 main,footer {
    padding:1rem;
    width: 100%;
    max-width: 700px;
    margin:0 auto;

 }
 main {
    flex:1;
 }
 footer {
    display: flex;
    flex-direction: column;
    gap:0.5rem;
    align-items: center;
    padding:3rem 0;
    padding-bottom: 4rem;
 }
 footer a {
    align-items: center;
    padding:0.3rem;
    background: var(--background--muted);
    border-radius: 4rem;
    border:1px solid transparent;
    display: flex;
    gap:0.5rem;
    transition-duration: 200ms;
    text-decoration: none;
 }
 footer a:hover {
      border-color: var(--color-link);
 }
 footer a img {
    max-width: 30px;
    aspect-ratio: 1/1;
    border-radius: 100%;

 }
</style>