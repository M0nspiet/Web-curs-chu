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

const Registr = () => {
  router.push({name: 'SingIn'})
}

</script>

<template>
    <section class="sections">
        <div class="singin-m">
            <div class="content">
                <h2 class="h2r">Registration</h2>
                <div class="form">
                    <div class="input">
                        <input v-model="text" type="email" class="vvod" required placeholder="email">
                    </div>
                    <div class="input">
                        <input v-model="name" class="vvod" required placeholder="username">
                    </div>
                    <div class="input">
                        <input v-model="password" class="vvod" type="password" placeholder="password">
                    </div>
                    <button @click="Registr" class="rbut">Зарегистрироваться</button>
                </div>
            </div>
        </div>
    </section>
</template>

<style>
@import './Registration.css';
</style>