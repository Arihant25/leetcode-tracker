import mongoose from "mongoose"

const ProblemSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  difficulty: {
    type: String,
    required: true,
  },
  tags: {
    type: [String],
    required: true,
  },
  dateSolved: {
    type: Date,
    required: true,
  },
  language: {
    type: String,
    required: true,
  },
})

export default mongoose.models.Problem || mongoose.model("Problem", ProblemSchema)
