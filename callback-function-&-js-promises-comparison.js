// xhr object to make HTTP requests
/*
var xhr = new XMLHttpRequest();

// function to initiate a GET request

var xhr = new XMLHttpRequest();
var url = 'https://api.example.com/users';
xhr.open('GET', url, true);

xhr.onload = () => {
    if (xhr.status >= 200 && xhr.status < 300) {
        try {
            var response = JSON.parse(xhr.resposeText)
            console.log(response);
        } catch (error) {
            console.log('Error: ', error);
        }
    }
}
xhr.send();
*/

// callback functions

const userLeft = false;
const userWatchingSocialMedia = false;

function watchGitRepoCallback(callback, error) {
    if (userLeft) {
        errorCallack({
            name: 'User Left',
            message: 'User has left the repository.'
        })
        } else if (userWatchingSocialMedia) {
            errorCallback({
                name: 'User Watching Social Media',
                message: 'User is looking at some feed.'
        })
        } else {
            callback({
                name: 'User reading repository',
                message: 'User is reading the repository. :)'
            })
        }
}
watchGitRepoCallback((message) => {
    console.log(message.name)
}, (error) => {
    console.log(error.name + ' ' + error.message)
});

// Promises Exercise

function watchingGitRepoPromise() {
    return new Promise((resolve, reject) => {
        if (userLeft) {
            reject({
                name: 'User has left the repository.',
                message: 'User is no longer reading the repo :('
            })
        } else if (userWatchingSocialMedia) {
            reject({
                name: 'User is on instagram',
                message: 'User is scrolling through social media.'
            })
        } else {
            resolve ({
                name: 'User is reading the repository',
                message: 'User is reading the repository. :)'
            })
        }
    })
}

watchingGitRepoPromise().then((message) => {
    console.log(message.name + ' ' + message.message);
}).catch((error) => {
    console.log(error.name + ' ' + error.message);
})
// promises are used for fetching data from a server, reading files or performing using .then() method and .catch()

// fetch method

/*
fetch('https://jsonplaceholder.typicode.com/posts')
    .then(handleResponse)
    .then(data => {
        console.log(data);
    })
    .catch(error => {
        console.error('Error:', error);
    });

// Post method is used to submit data to be processed to a specified resource
const newPost = {
    title: 'New Post',
    body: 'This is the body of the new post.',
    userId: 1
},
fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(newPost)
})
    .then(handleResponse)
    .then(data => {
        console.log('Post Request Result:', data);
})
    .catch(error => {
        console.error('Error:', error);
});
*/