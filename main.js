async function getData() {
    try {
        let res = await fetch('http://localhost:3000/posts');
        let posts = await res.json();
        let body = document.getElementById('table_body');
        body.innerHTML = '';
        for (const post of posts) {
            let rowStyle = post.isDeleted ? 'style="text-decoration: line-through;"' : '';
            body.innerHTML += `<tr ${rowStyle}>
                <td>${post.id}</td>
                <td>${post.title}</td>
                <td>${post.views}</td>
                <td><input type='submit' value='Delete' onclick='
                Delete(${post.id})'></td>
            </tr>`
        }
    } catch (error) {
        console.log(error);
    }
}
async function Save() {
    let id = document.getElementById('txt_id').value;
    let title = document.getElementById('txt_title').value;
    let views = document.getElementById('txt_views').value;
    
    if (id) {
        // Edit existing post
        let getItem = await fetch('http://localhost:3000/posts/' + id);
        if (getItem.ok) {
            let res = await fetch('http://localhost:3000/posts/'+id, {
                method: 'PUT',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    title: title,
                    views: views
                })
            })
            if (res.ok) {
                console.log("thanh cong");
                getData();
            }
        }
    } else {
        // Create new post with auto-increment ID
        let res = await fetch('http://localhost:3000/posts');
        let posts = await res.json();
        let maxId = posts.length > 0 ? Math.max(...posts.map(p => p.id)) : 0;
        let newId = maxId + 1;
        
        let createRes = await fetch('http://localhost:3000/posts', {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                id: newId,
                title: title,
                views: views,
                isDeleted: false
            })
        })
        if (createRes.ok) {
            console.log("thanh cong");
            getData();
        }
    }
}
async function Delete(id) {
    // Soft delete by setting isDeleted to true
    let getItem = await fetch('http://localhost:3000/posts/' + id);
    if (getItem.ok) {
        let post = await getItem.json();
        let res = await fetch('http://localhost:3000/posts/' + id, {
            method: 'PUT',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                ...post,
                isDeleted: true
            })
        })
        if (res.ok) {
            console.log("xoa thanh cong");
            getData();
        }
    }
}
getData();

