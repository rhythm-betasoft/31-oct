<template>
    <h1 class="text-center my-5">All Registered Users</h1>
    <v-container>
        <v-row>
            <v-col v-for="user in arr" :key="user.email" cols="12" sm="6" md="4" lg="3">
                <v-card class="mx-auto my-2" max-width="400" style="background-color: #CB8B47;">
                    <h4 class="ms-1">{{ user.id }}</h4>
                    <v-card-title class="d-flex justify-center">
                        <span>{{ user.name }}</span>
                    </v-card-title>
                    <v-card-subtitle class="text-center">{{ user.email }}</v-card-subtitle>
                </v-card>
            </v-col>
        </v-row>


    </v-container>
</template>


<script>
import axios from 'axios'

export default {
    data() {
        return {
            arr: [],
            error: null
        }
    },
    mounted() {
        this.getData()
    },
    methods: {
        async getData() {
            try {
                const response = await axios.get('http://localhost:5000/users')
                console.log(response.data);
                this.arr = response.data.users
                console.log(this.arr);

            } catch (err) {
                this.error = err.message || 'Failed to fetch data'
                console.log("not working")
            }
        }
    }
}
</script>
