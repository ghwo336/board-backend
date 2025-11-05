const mongoose = require('mongoose');

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },

    content: {
      type: String,
      required: true,
      trim: true,
    },

    author: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50,
    },

    viewCount: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {timestamps: true, versionKey: false}
);

postSchema.virtual('id').get(function () {
  return this._id.toHexString();
});

postSchema.set('toJSON', {
  virtuals: true,
  transform: (doc, ret) => {
    delete ret._id;
  },
});
postSchema.index({createdAt: -1});

postSchema.statics.findAllWithPagination = async function (
  page = 1,
  limit = 10
) {
  try {
    const skip = (page - 1) * limit;
    const posts = await this.find()
      .sort({createdAt: -1})
      .skip(skip)
      .limit(limit)
      .lean();
    return posts;
  } catch (error) {
    throw new Error('게시물 조회 중 오류 발생: ' + error.message);
  }
};

postSchema.statics.countAll = async function () {
  try {
    return await this.countDocuments();
  } catch (error) {
    throw new Error('게시물 수 조회 중 오류 발생: ' + error.message);
  }
};

postSchema.statics.findByPostId = async function (id) {
  try {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return null;
    }
    return await this.findById(id).lean();
  } catch (error) {
    throw new Error('게시물 조회 중 오류 발생: ' + error.message);
  }
};

postSchema.statics.incrementViewCount = async function (id) {
  try {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return null;
    }
    return await this.findByIdAndUpdate(
      id,
      {$inc: {viewCount: 1}},
      {new: true}
    ).lean();
  } catch (error) {
    throw new Error('조회수 증가 중 오류 발생: ' + error.message);
  }
};

postSchema.statics.getSummary = function () {
  return {
    id: this._id,
    title: this.title,
    author: this.author,
    createdAt: this.createdAt,
    viewCount: this.viewCount,
  };
};
const Post = mongoose.model('Post', postSchema);

module.exports = Post;
