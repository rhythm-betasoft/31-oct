<template>

    <v-container fluid class="py-10  " style="margin-top: 100px; margin-left: 120px;">
      <v-row>

        <v-col cols="12" md="4" class="d-flex justify-center">
          <v-card class="elevation-2 text-center" width="300px" style="background-color: #D9D9D9;">
    <v-img
              src="https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png" 
              height="250px"
              alt="Profile Image"
              class="white--text align-end"
            > 
            </v-img>
            <v-divider class="my-2"></v-divider>
             <v-card-title class="text-center">ID: {{ store.user.id }}</v-card-title>
            <v-card-subtitle class="text-center fw-bold">{{ store.user.name }}</v-card-subtitle>
            <v-card-subtitle class="text-center fw-bold">{{ store.user.email }}</v-card-subtitle>
           
          </v-card>
        </v-col>

        <v-col cols="12" md="8">
          <v-card class="elevation-2 " style="max-width: 900px;background-color:#D9D9D9;">
            <v-card-title>General Information</v-card-title>
            <v-card-text>
              <v-row>
                <v-col cols="6" sm="4">
                   <v-divider class="my-2"></v-divider>
                  <div><strong>Age:</strong></div>
                   <v-divider class="my-2"></v-divider>
                  <div><strong>Gender:</strong></div>
                   <v-divider class="my-2"></v-divider>
                  <div><strong>Religion:</strong></div>
                   <v-divider class="my-2"></v-divider>
                  <div><strong>Blood Group:</strong></div>
                   <v-divider class="my-2"></v-divider>
                </v-col>
                <v-col cols="6" sm="8">
                  <v-divider class="my-2"></v-divider>
                  <div>21</div>
                  <v-divider class="my-2"></v-divider>
                  <div>Male</div>
                  <v-divider class="my-2"></v-divider>
                  <div>Hindu</div>
                  <v-divider class="my-2"></v-divider>
                  <div>B+</div>
                  <v-divider class="my-2"></v-divider>
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>


          <v-card class="elevation-2 mt-4" style="max-width: 900px;background-color:#D9D9D9">
            <v-card-title>Other Information</v-card-title>
            <v-card-text>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt aliquid deleniti accusamus quidem facere
                veniam alias nostrum iusto fuga, dolorem, explicabo quasi voluptatum doloremque maiores, qui est obcaecati
                laudantium consequuntur quas et. Neque deleniti in deserunt natus, amet velit, aspernatur veniam iure odio
                beatae quibusdam laudantium, cum vitae ab consequuntur.</p>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-container>

</template>

<script>
import { authStore } from '../store/authStore.js';

export default {
  data() {
    return {
      store: authStore(),
    };
  },
  methods: {
    getUserData() {
      console.log(this.store.user.name);
    },
  },
  mounted() {
    this.getUserData();
  },
};
</script>

<style scoped>
.v-avatar img {
  border-radius: 50%;
}

.v-card {
  margin-bottom: 20px;
}

.v-card-title {
  font-size: 1.5em;
}

.v-col {
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
