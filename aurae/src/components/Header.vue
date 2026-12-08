<script>
const navegacao = ref(
    {
        nome: "Lançamentos", 
        link: ""
    }, 
    {
        nome: "Homens",
        link: ""
    }, 
    {
        nome: "Mulheres", 
        link: ""
    }, 
    {
        nome: "Infantil",
        link: ""
    }, 
    {
        nome: "Esportes", 
        link: ""
    }, 
    {
        nome: "Black Friday",
        link: ""
    }
)
</script>

<template>
    <h1>
        <img src="" alt="Logo">
        <span>Aurae</span>
    </h1>

    <nav>
        <ul v-for="nav in navegacao">
            <li><a href="nav.link">{{ nav.nome }}</a></li>
        </ul>
    </nav>

</template>
<style scoped>
</style>