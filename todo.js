async function fetchdata() {
    try {
let data=await fetch ('https://dummyjson.com/todos')
        let todo=await data.json()
        console.log(todo);
        let str=`
        
        
         <table>
        <thead>
            <tr>
                <th>ID</th>
                <th>TODO</th>
                <th>COMPLETED</th>
                <th>USERID</th>
            </tr>
        </thead>
        <tbody>
            
        
        `
        todo.todos.map(pro =>{
            str+=`
            <tr>
              <td>${pro.id}</td>
              <td>${pro.todo}</td>
              <td>${pro.completed ? '✔': '❌'}</td>
              <td>${pro.userId}</td>  
            </tr>
        
            
            
            `;
        });
        str+=`
        </tbody>
    </table>
        `;
        document.getElementById('cntr').innerHTML=str;
    } catch (error) {
        console.log(error);
        
    }
}fetchdata()