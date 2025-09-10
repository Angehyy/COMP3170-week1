import BlogEntry from "./BlogEntry" 
function App() {
  return (
    <div>
      <h1>My Blog</h1>
      <BlogEntry 
        title="Lemme go home" 
        summary="Lorem ipsum dolor sit amet consectetur adipisicing 
        elit. Consequatur possimus atque ea velit debitis consectetur 
        exercitationem modi voluptate nostrum accusamus veritatis 
        voluptatem voluptatibus itaque, facere illo ipsam impedit
        enim voluptas." />
      <BlogEntry 
        title="I wish I could go home" 
        summary="Lorem ipsum dolor sit amet consectetur adipisicing 
        elit. Consequatur possimus atque ea velit debitis consectetur 
        exercitationem modi voluptate nostrum accusamus veritatis 
        voluptatem voluptatibus itaque, facere illo ipsam impedit
        enim voluptas." />
      <BlogEntry 
        title="I'm hungry"
        summary="Lorem ipsum dolor sit amet consectetur adipisicing 
        elit. Consequatur possimus atque ea velit debitis consectetur 
        exercitationem modi voluptate nostrum accusamus veritatis 
        voluptatem voluptatibus itaque, facere illo ipsam impedit
        enim voluptas." />
    </div>
  ) 
}

export default App
