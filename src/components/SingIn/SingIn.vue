<script setup>
import { onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter()


onMounted(() => {
  document.body.classList.add('singin-background');
});

onUnmounted(() => {
  document.body.classList.remove('singin-background');
});

const goHome = () => {
  router.push('/')
}
</script>

<template>
    <section class="sections">
        <div class="singin-m">
            <div class="content">
                <h2 class="h2s">Sing In</h2>
                <div class="form">
                    <div class="input">
                        <input v-model="name" class="vvod" required placeholder="username">
                    </div>
                    <div class="input">
                        <input v-model="password" class="vvod" type="password" placeholder="password">
                    </div>
                    <button @click="goHome" class="sbut">Вход</button>
                </div>
            </div>
        </div>
    </section>
</template>

<style>
@import './SingIn.css';
</style>