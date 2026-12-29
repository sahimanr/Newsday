
import React, { Component } from 'react'
import Newsitem from './newsitem'

export class News extends Component {

    constructor() {
        super();
        this.state = {
            article: [],
            page: 1,
            loading: false
        }
    }

    async fetchNews(page) {

        this.setState({ loading: true });

        try {
            let url = `https://newsday-z1ie.onrender.com/api/news?category=${this.props.category}&page=${page}`;


            let data = await fetch(url);
            let parsedData = await data.json();

            if (!data.ok) {
                throw new Error(parsedData.error);
            }

            this.setState({
                article: parsedData.news || [],
                page: page,
                loading: false
            });

        } catch (error) {
            console.log(error);
            this.setState({ loading: false });
        }
    }

    async componentDidMount() {
        this.fetchNews(1);
    }

    prevbut = () => {
        this.fetchNews(this.state.page - 1);
    }

    nextbut = () => {
        this.fetchNews(this.state.page + 1);
    }

    render() {
        return (
            <>
                <div className='container my-3'>
                    <h1>Top News</h1>

                    {this.state.loading && <p>Loading...</p>}

                    <div className="row gy-4">

                        {this.state.article.map((element) => {

                            return (
                                <div key={element.id || element.url} className="col-md-4">

                                    <Newsitem
                                        title={element.title}
                                        description={element.description ? element.description.slice(0, 88) : ""}
                                        urlToImage={element.image}
                                        url={element.url}
                                    />

                                </div>
                            )
                        })}

                    </div>
                </div>

                <div className="container d-flex justify-content-between my-3">

                    <button
                        disabled={this.state.page <= 1 || this.state.loading}
                        onClick={this.prevbut}
                        className="btn btn-primary">
                        &larr; Previous
                    </button>

                    <button
                        disabled={this.state.article.length < 12 || this.state.loading}
                        onClick={this.nextbut}
                        className="btn btn-primary">
                        Next &rarr;
                    </button>

                </div>
            </>
        )
    }
}

export default News
