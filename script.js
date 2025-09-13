async function fetchUser(params) {
    try {
        let apiURL = "https://jsonplaceholder.typicode.com/users";

        showLoading(true);
        
        let respose = await fetch(apiURL);
        let users = await respose.json();

        let tableBody = document.getElementById("tableBody");
        let table = document.getElementById("table");
        let loading = document.getElementById("loading");

        clearTable();
        table.style.display = "table";

        users.forEach((user) =>{
            let row = `
            <tr>
                <td>${user?.id || "No data"}</td>
                <td>${user?.name || "No data"}</td>
                <td>${user?.email || "No data"}</td>
                <td>${user?.address?.city || "No data"}</td>
                <td>${user?.phone || "No data"}</td>
                <td>${user?.website || "No data"}</td>
                <td>${user?.company?.name || "No data"}</td>
            </tr>`

            tableBody.innerHTML += row;

            showLoading(false);
        })

    } catch (error) {
        console.log(error);
        document.getElementById("loading").innerText = "Error loading data!"
        loading.style.display = "block";
    }
}

function showLoading(show) {
    let loading = document.getElementById("loading");
    loading.style.display = show ? "block" : "none";
}


function clearTable() {
    document.getElementById("tableBody").innerHTML = "";
}

function loadData() {
    clearTable();
    fetchUser();
}
