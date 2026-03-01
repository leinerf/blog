class postModel {
    static posts = [];
    static createPost(title, body, author) {
        const id = this._createID();
        return {
            id: id,
            title: title,
            body: body,
            author: author
        }
    }
    static getPosts() {
        return this.posts;
    }
    static getPost(id) {
        return this.posts.find((post) => id === post.id);
    }
    static addPost(title, body, author) {
        const post = this.createPost(title, body, author);
        this.posts.push(post);
        return post.id;
    }
    static updatePost(id, updatedPost) {
        const post = this.getPost(id);
        if (!post) {
            return;
        }
        post.title = updatedPost.title || post.title;
        post.body = updatedPost.body || post.body;
        post.author = updatedPost.author || post.author;
    }
    static deletePost(id) {
        const indx = this.posts.findIndex((post) => id === post.id);
        this.posts.splice(indx, 1);
    }
    static _createID() {
        let res = 0;
        for (let i = 0; i < 8; i++) {
            res = (res * 10) + Math.floor(Math.random() * 10);
        }
        return res;
    }
}

export default postModel;