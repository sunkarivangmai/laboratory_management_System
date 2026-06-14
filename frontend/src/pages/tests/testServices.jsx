export const searchTests =
async (query) => {

  const response =
    await api.get(
      `/tests/?search=${query}`
    );

  return response.data;
};
const [search,
setSearch] =
useState("");
<><input
    placeholder="Search Test"
    value={search}
    onChange={(e) => setSearch(
        e.target.value
    )} /><button
        onClick={async () => {

            const result = await searchTests(
                search
            );

            setTests(
                result.results
            );

        } }
    >
        Search
    </button></>