const btn = document.getElementById("btn")
const userDiv = document.getElementById("users")

btn.addEventListener("click",async()=>{
    const token = localStorage.getItem("token")

    const response = await fetch(
        "http://localhost:3000/admin",
        {
            method:"GET",
            headers:{
                "Authorization":token
            },
        }
    )

    const result = await response.json()
    const users = result

    userDiv.innerHTML = ""

    users.forEach((user) => {
        userDiv.innerHTML+=`
            <h3>${user.username}</h3>
            <button onclick="deleteUser('${user._id}')">Delete</button>
            <hr>
        `
    })
})


async function deleteUser(id){
    const token = localStorage.getItem("token")

    const response = await fetch(
        `http://localhost:3000/admin/${id}`,
        {
            method:"DELETE",
            headers:{
                "Authorization":token
            }
        }
    )

    if(response.ok){
        console.log("User deleted")
        btn.click()
    }
    else{
        console.log("Delete failed")
    }
}


const btn1 = document.getElementById("btn1")

btn1.addEventListener("click",()=>{
    localStorage.removeItem('token')
    console.log('logout')
})
