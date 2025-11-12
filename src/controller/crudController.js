import axios from "axios";

// Get APi
export const getAllPost = async (req, res) => {
  try {
    const { data } = await axios.get(process.env.API_BASE);
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: "Failed Get Post", error: error.message });
  }
};

export const createPost = async (req, res) => {
  try {
    const { data } = await axios.post(process.env.API_BASE, req.body);
    res.status(201).json(data);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed creating post", error: err.message });
  }
};

export const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { data } = await axios.put(`${process.env.API_BASE}/${id}`, req.body);
    res.status(200).json(data);
  } catch (error) {
    res
      .status(500)
      .json({ error: "Failed update post", details: error.message });
  }
};

export const DeletePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { data } = await axios.delete(`${process.env.API_BASE}/${id}`);
    res.status(200).json(data);
  } catch (error) {
    res
      .status(500)
      .json({ error: "Failed to delete post", details: error.message });
  }
};
