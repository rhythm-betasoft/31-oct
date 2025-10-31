import { ref, computed } from "vue";
import CustomStore from "devextreme/data/custom_store";
import axios from "axios"; 

export default function useUsersData() {
  const Loader = ref(true);
  const dataGridRef = ref(null);
// const searchQuery = ref('');
  const paginationOption = {
    visible: true,
    displayMode: "compact",
    allowedPageSizes: [5, 10, 20],
    showPageSizeSelector: true,
    showInfo: true,
  };
  //  watch(searchQuery, () => {
  //   if (dataSource) {
  //     dataSource.load(); 
  //   }
  // });

  const dataSource = new CustomStore({
    key: "id",
    load: async (loadOptions) => {
      const skip = loadOptions.skip;
      const take = loadOptions.take;

         const sortField = loadOptions.sort && loadOptions.sort[0] ? loadOptions.sort[0].selector : null;
      const sortOrder = loadOptions.sort && loadOptions.sort[0] && loadOptions.sort[0].desc ? 'DESC' : 'ASC'; 
      try {
        const response = await axios.get("http://localhost:5000/users", {
          params: { skip, take,sortOrder,sortField },   //,searchQuery: searchQuery.value
        });

        const data = response.data.data.map((user) => ({
          ...user, 
        }));

        if (Loader.value) Loader.value = false;
        return { data, totalCount: response.data.totalCount ?? 0 };   
      } catch (error) {
        if (Loader.value) Loader.value = false;
        return { data: [], totalCount: 0 };
      }
    },
remove: async (key) => {
  console.log(key);
  await axios.delete(`http://localhost:5000/users/${key}`);
  return true;
},
  update: async (key, values) => {
  const payload = {};
  if (values.name) payload.name = values.name;
  if (values.username) payload.username = values.username;
  if (values.gender) payload.gender = values.gender;
  if (values.blood_group) payload.blood_group = values.blood_group;
  if (values.email) payload.email = values.email;
  if (values.role) payload.role = values.role;
  console.log('Sending Payload:', payload);
  await axios.put(`http://localhost:5000/users/${key}`, payload);
  return true;
}

  });

  const dxGrid = computed(() => (dataGridRef.value ? dataGridRef.value.instance : null));

  return {
    dataSource,
    paginationOption,
    Loader,
    //  searchQuery,
  };
}
