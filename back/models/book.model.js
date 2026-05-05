module.exports = mongoose => {
  const Schema = mongoose.Schema;

  let BookSchema = new Schema({
    title:         { type: String, required: true },
    description:   { type: String, default: '' },
    publishedYear: { type: Number },
    genre:         { type: String, default: '' },
    available:     { type: Boolean, default: true },
    author:        { type: Schema.Types.ObjectId, ref: 'Author', required: true }
  }, { timestamps: true });

  BookSchema.method('toJSON', function () {
    const { __v, _id, ...object } = this.toObject();
    object.id = _id;
    return object;
  });

  const Book = mongoose.model('Book', BookSchema);
  return Book;
};
