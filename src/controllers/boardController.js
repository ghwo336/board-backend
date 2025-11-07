const Post = require('../models/boardModels');

// 모든 게시물 조회 핸들러
exports.getAllPosts = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const posts = await Post.findAllWithPagination(page, limit);
    const totalPosts = await Post.countAll();
    const totalPages = Math.ceil(totalPosts / limit);

    res.status(200).json({
      page,
      limit,
      totalPages,
      totalPosts,
      posts,
    });
  } catch (error) {
    next(error);
  }
};

// 새 게시글 생성 컨트롤러
exports.createPost = async (req, res, next) => {
  try {
    const {title, content, author} = req.body;
    if (!title || !content || !author) {
      return res.status(400).json({message: '모든 필드를 채워주세요.'});
    }

    if (title.trim().length === 0 || content.trim().length === 0) {
      return res
        .status(400)
        .json({message: '제목과 내용은 공백일 수 없습니다.'});
    }

    const newPost = await Post.create({title, content, author});
    res.status(201).json({
      success: true,
      message: '게시물이 성공적으로 생성되었습니다.',
      data: newPost,
    });
  } catch (error) {
    next(error);
  }
};

// 게시글 수정 컨트롤러

exports.updatePost = async (req, res, next) => {
  try {
    const {id} = req.params;
    const {title, content} = req.body;
    if (!title || !content) {
      return res.status(400).json({
        success: false,
        message: '제목과 내용을 모두 입력하세요',
      });
    }
    const updatePost = await Post.findByIdAndUpdate(
      id,
      {
        title,
        content,
      },
      {new: true, runValidators: true}
    );
    if (!updatePost) {
      return res.status(404).json({
        success: false,
        message: '해당 ID의 게시글을 찾을 수 없습니다.',
      });
    }
    res.status(200).json({
      success: true,
      message: '게시글이 성공적으로 수정되었습니다.',
      data: updatePost,
    });
  } catch (error) {
    next(error);
  }
};

// 게시물 삭제 컨트롤러

exports.deletePost = async (req, res, next) => {
  try {
    const {id} = req.params;
    const deletedPost = await Post.findByIdAndDelete(id);
    if (!deletedPost) {
      return res.status(404).json({
        success: false,
        message: '해당 ID의 게시글을 찾을 수 없습니다.',
      });
    }
    res.status(200).json({
      success: true,
      message: '게시글이 성공적으로 삭제되었습니다.',
    });
  } catch (error) {
    next(error);
  }
};
