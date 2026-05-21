const CreateUserRequestBuilder = class CreateUserRequestBuilder {
    constructor(request) {
        this.request = request;
        this.url = 'https://reqres.in/api/users';
        this.headers = { 
            'Content-Type': 'application/json',
            'x-api-key': 'free_user_3E1P6iXX3qc1plU0w2snwzDG9ci'
        };
        this.body = {};
    }

    withName(name) {
        this.body.name = name;
        return this;
    }

    withJob(job) {
        this.body.job = job;
        return this;
    }

    async execute() {
        console.log(`[REQUEST] URL: ${this.url}`);
        console.log(`[REQUEST] Method: POST`);
        console.log(`[REQUEST] Body: ${JSON.stringify(this.body)}`);

        const response = await this.request.post(this.url, {
            headers: this.headers,
            data: this.body
        });

        console.log(`[RESPONSE] Status: ${response.status()}`);

        return response;
    }
};

module.exports = { CreateUserRequestBuilder };
