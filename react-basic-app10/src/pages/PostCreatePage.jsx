import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { createPost } from "../api/posts";
import PostForm from "../components/PostForm";
import { queryKeys } from "../constants/queryKeys";

function PostCreatePage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();  
  // const createMutation 이라는 변수에 useMutation을 사용합니다.
  // 타겟 함수는 createPost
  // 성공시 키 세팅
  // toast로 등록되었다고 알려주기
  // 실패시 toast로 실패 했다고 알려주기
  // 아래 handleCreate 함수에서 위 createMutation 호출 하기
  // formValues를 호출할 때 넘겨줘야 함.
  const createMutation = useMutation({
    mutationFn: createPost,
    onSuccess: (createdPost) => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.posts,
      });

      toast.success("게시글이 등록되었습니다.");
      navigate(`/posts/${createdPost.id}`);
    },
    onError: () => {
      toast.error("게시글을 등록하지 못했습니다.");
    },
  });

  const handleCreate = (formValues) => {
    createMutation.mutate(formValues);
  };

  return (
    <section className="page">
      <div className="pageHeader">
        <p>Create</p>
        <h2>게시글 작성</h2>
        <span>
          제목, 작성자, 내용을 입력해 새 게시글을 등록합니다.
        </span>
      </div>

      <PostForm
        submitLabel="등록"
        isSubmitting={createMutation.isPending}
        onSubmit={handleCreate}
        onCancel={() => navigate("/posts")}
      />
    </section>
  );
}

export default PostCreatePage;