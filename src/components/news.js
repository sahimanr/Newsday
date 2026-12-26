import React, { Component } from 'react'
import Newsitem from './newsitem'

export class News extends Component {

    constructor() {
        super();
        this.state = {
            article: [],
            page: 1
        }
    }

    async componentDidMount() {
        let url = `https://api.currentsapi.services/v1/search?keywords=${this.props.category}&language=en&sortBy=publishedAt&page_number=1&page_size=12&apiKey=jjfsQY4onkV43Uq0fL-ee9VyJMdf1afaByiMGONrgUwBCoQO`
        let data = await fetch(url)
        let parsedData = await data.json()
        this.setState({ article: parsedData.news, total_res:parsedData.totalResults })
    }

    prevbut = async() => {
        let url = `https://api.currentsapi.services/v1/search?keywords=${this.props.category}&language=en&sortBy=publishedAt&page_number=${this.state.page - 1}&page_size=12&apiKey=jjfsQY4onkV43Uq0fL-ee9VyJMdf1afaByiMGONrgUwBCoQO`
        let data = await fetch(url)
        let parsedData = await data.json()
        this.setState({
            page: this.state.page - 1,
            article: parsedData.news
        })
    }

    nextbut = async () => {
        let url = `https://api.currentsapi.services/v1/search?keywords=${this.props.category}&language=en&sortBy=publishedAt&page_number=${this.state.page + 1}&page_size=12&apiKey=jjfsQY4onkV43Uq0fL-ee9VyJMdf1afaByiMGONrgUwBCoQO`
        let data = await fetch(url)
        let parsedData = await data.json()
        this.setState({
            page: this.state.page + 1,
            article: parsedData.news
        })
    }

    render() {
        return (
            <>
                <div className='container my-3'>
                    <h1>Tops news</h1>

                    <div className="row gy-4">
                        {this.state.article.map((element) => {
                            return <div key={element.url} className="col-md-4">
                                <Newsitem title={element.title} description={element.description ? element.description.slice(0, 88) : ""} urlToImage={element.image} url={element.url} />
                            </div>
                        })}


                    </div>

                </div>
                <div className="container d-flex justify-content-between">
                    <button disabled={this.state.page <= 1} onClick={this.prevbut} type="button" className="btn btn-primary">&larr; Previous</button>
                    <button disabled={this.state.page+1>Math.ceil(this.state.total_res/20)} type="button" onClick={this.nextbut} className="btn btn-primary">Next &rarr;</button>
                </div>
            </>
        )
    }
}

export default News
