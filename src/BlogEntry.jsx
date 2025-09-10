function BlogEntry(props) {
    const buttonLabel = "Read More"
    return (
        <div>
            <h2>{props.title}</h2>
            <p>{props.summary}</p>
            <button>{buttonLabel}</button>
        </div>
    )
}
    
export default BlogEntry;