module.exports = mongoose => {
  const Schema = mongoose.Schema;

  let AuthorSchema = new Schema({
    name:        { type: String, required: true },
    nationality: { type: String, default: '' },
    birthYear:   { type: Number },
    bio:         { type: String, default: '' }
  }, { timestamps: true });

  AuthorSchema.method('toJSON', function () {
    const { __v, _id, ...object } = this.toObject();
    object.id = _id;
    return object;
  });

  const Author = mongoose.model('Author', AuthorSchema);
  return Author;
};
