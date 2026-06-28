const defaultUser = {
  username: "Seed User",
  userPhoto: "https://example.com/default-photo.png",
  email: "seed@example.com",
};

const books = [
  {
    title: "The Silent Patient",
    summary:
      "A gripping psychological thriller about a woman’s act of violence against her husband—and the therapist obsessed with uncovering her motive.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJyg9nW01DcHBh2RbNBjULsMSpMLUTjgSH8w&s",
    author: "Alex Michaelides",
    genre: "Mystery & Thriller",
    discountPrice: 9.99,
    officialPrice: 14.99,
    rating: 4.7,
    ...defaultUser,
  },
  {
    title: "Gone Girl",
    summary:
      "A twisted tale of marriage, deceit, and media manipulation that keeps readers guessing until the final page.",
    image:
      "https://m.media-amazon.com/images/I/71TKGa2VYvL._AC_UF894,1000_QL80_.jpg",
    author: "Gillian Flynn",
    genre: "Mystery & Thriller",
    discountPrice: 8.49,
    officialPrice: 13.99,
    rating: 4.6,
    ...defaultUser,
  },
  {
    title: "The Girl with the Dragon Tattoo",
    summary:
      "A dark and compelling mystery that delves into family secrets, corruption, and revenge.",
    image:
      "https://m.media-amazon.com/images/M/MV5BMTczNDk4NTQ0OV5BMl5BanBnXkFtZTcwNDAxMDgxNw@@._V1_.jpg",
    author: "Stieg Larsson",
    genre: "Mystery & Thriller",
    discountPrice: 10.99,
    officialPrice: 16.99,
    rating: 4.8,
    ...defaultUser,
  },
  {
    title: "The Da Vinci Code",
    summary:
      "A symbologist uncovers shocking secrets hidden in famous artworks and religious history.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQA10OgLkzYS6SmTrjapMMN9r5fCSS-YY8dUS5Phqc4uCbpvJbC5JP3spz1fSeiC2p94ZI&usqp=CAU",
    author: "Dan Brown",
    genre: "Mystery & Thriller",
    discountPrice: 7.99,
    officialPrice: 12.99,
    rating: 4.5,
    ...defaultUser,
  },
  {
    title: "Big Little Lies",
    summary:
      "A brilliant take on ex-husbands, second wives, and the dangerous little lies we tell ourselves.",
    image:
      "https://upload.wikimedia.org/wikipedia/en/1/1f/Big_Little_Lies_Cover.jpg",
    author: "Liane Moriarty",
    genre: "Mystery & Thriller",
    discountPrice: 8.99,
    officialPrice: 14.49,
    rating: 4.6,
    ...defaultUser,
  },
  {
    title: "The Woman in the Window",
    summary:
      "An agoraphobic woman believes she witnessed a crime in a neighboring house.",
    image:
      "https://nikagrizila.com/wp-content/uploads/2023/10/81D7dAhez6L._AC_UF10001000_QL80_.jpg",
    author: "A.J. Finn",
    genre: "Mystery & Thriller",
    discountPrice: 9.49,
    officialPrice: 13.49,
    rating: 4.4,
    ...defaultUser,
  },
  {
    title: "It Ends with Us",
    summary:
      "A powerful story about love, heartbreak, and finding the strength to stand up for yourself.",
    image:
      "https://tuniquebd.com/wp-content/uploads/2022/09/bookedwithemilee_299930791_168638659045147_5960168883073730946_n.jpg",
    author: "Colleen Hoover",
    genre: "Romance",
    discountPrice: 8.99,
    officialPrice: 12.99,
    rating: 4.8,
    ...defaultUser,
  },
  {
    title: "The Love Hypothesis",
    summary:
      "A charming fake-dating romance between a scientist and a professor that sparks real chemistry.",
    image:
      "https://img.drz.lazcdn.com/static/bd/p/324583655a0969ac1c56ea324ea56696.jpg_720x720q80.jpg",
    author: "Ali Hazelwood",
    genre: "Romance",
    discountPrice: 9.49,
    officialPrice: 14.99,
    rating: 4.7,
    ...defaultUser,
  },
  {
    title: "People We Meet on Vacation",
    summary:
      "Two best friends who fell apart reunite for one last trip to fix everything.",
    image:
      "https://imgv2-2-f.scribdassets.com/img/document/767771625/original/79e2d98a8b/1?v=1",
    author: "Emily Henry",
    genre: "Romance",
    discountPrice: 8.29,
    officialPrice: 13.49,
    rating: 4.6,
    ...defaultUser,
  },
  {
    title: "The Notebook",
    summary: "A timeless love story of passion and destiny that spans decades.",
    image:
      "https://bookowlsbd.com/cdn/shop/files/1701407067942.jpg?v=1704302481",
    author: "Nicholas Sparks",
    genre: "Romance",
    discountPrice: 7.99,
    officialPrice: 12.99,
    rating: 4.8,
    ...defaultUser,
  },
];

module.exports = books;
