<template>
  <v-container>
    <h1 class="text-center my-5">All Registered Users</h1>
    <DxGrid
      api-url="http://localhost:5000/users"
      :columns="columns"
      :editing="editingOptions"
      :sorting="sortingOptions"
      :filter-row="filterRowOptions"
    />
  </v-container>
</template>

<script>
import DxGrid from '../components/DxGrid.vue';
import 'devextreme/dist/css/dx.light.css';
export default {
  components: { DxGrid },
  data() {
    return {
      columns: [
        { dataField: 'id', caption: 'ID', width: 150 },
        { dataField: 'name', caption: 'Name', width: 300 },
        { dataField: 'email', caption: 'Email' },
        { dataField: 'role', caption: 'Role', width: 200 }
      ],
      editingOptions: { mode: 'popup', allowUpdating: true, allowDeleting: true, allowAdding: true },
      sortingOptions: { mode: 'multiple' },
      filterRowOptions: { visible: true }
    };
  }
};
</script>
