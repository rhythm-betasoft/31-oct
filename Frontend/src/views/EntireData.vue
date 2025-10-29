<template>
    <h1 class="text-center my-5">All Registered Users</h1>
    <v-container>
        <v-row>
            <v-col v-for="user in arr" :key="user.email" cols="12" sm="6" md="4" lg="3">
                <v-card class="mx-auto my-2" max-width="400" style="background-color: #D9D9D9;">
                    <h4 class="ms-1">{{ user.id }}</h4>
                    <v-card-title class="d-flex justify-center">
                        <span>{{ user.name }}</span>
                    </v-card-title>
                    <v-card-subtitle class="text-center">{{ user.email }}</v-card-subtitle>

                    <div class="d-flex justify-center mt-4">
                        <v-btn class="bg-warning mr-5" @click="editUser(user)">Edit</v-btn>
                        <v-btn class="bg-error" @click="deleteUser(user.id)">Delete</v-btn>
                    </div>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
    <v-dialog v-model="flag" max-width="500px">
        <v-card>
            <v-card-title>Edit User</v-card-title>
            <v-card-text>
                <v-form>
                    <v-text-field label="Name" v-model="editedUser.name"></v-text-field>
                    <v-text-field label="Email" v-model="editedUser.email"></v-text-field>
                </v-form>
            </v-card-text>
            <v-card-actions>
                <v-btn @click="flag = false" class="bg-error">cancel</v-btn>
                <v-btn @click="saveChanges" class="bg-success">save</v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog>
</template>
<script>
import axios from 'axios'
export default {
    data() {
        return {
            arr: [],
            error: null,
            flag: false,
            editedUser: {
                id: null,
                name: '',
                email: ''
            }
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
        },
        async deleteUser(userId) {
            try {
                const response = await axios.delete(`http://localhost:5000/users/${userId}`)
                console.log(response.data.message);
                this.arr = this.arr.filter(user => user.id != userId)
            }
            catch (error) {
                console.log(error.message || 'Failed to delete user');
            }
        },
        editUser(user) {
            this.editedUser = { ...user }
            this.flag = true;
        },
        async saveChanges() {
            try {
                const response = await axios.put(`http://localhost:5000/users/${this.editedUser.id}`, {
                    name: this.editedUser.name,
                    email: this.editedUser.email
                });
                console.log(response.data.message);
                this.arr = this.arr.map(user =>
                    user.id === this.editedUser.id ? { ...this.editedUser } : user
                );
                this.flag = false;
            } catch (error) {
                console.log(error.message || "Failed to update user");
            }
        }


    }
}
</script>
