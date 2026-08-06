import { useNavigate } from "react-router-dom";
import PostForm from "../components/PostForm";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { createPost } from "../api/posts";
import { queryKeys } from "../constants/queryKeys";
import { toast } from "react-toastify";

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
  const createmutation = useMutation({
    mutationFn: createPost,
    onSuccess: (createdPost) => {
      queryClient.invalidateQueries({queryKey: queryKeys.posts})
      toast.success('게시물 등록이 완료되었습니다.')
    },
    onError: () => {
      toast.error('게시물 등록에 실패하였습니다.')
    }
  })

  // 작성 API를 호출 
  const handleCreate = (formValues) => {
    createmutation.mutate(formValues);
  };

  return (
    <section className="page">
      <div className="pageHeader">
        <p>Create</p>
        <h2>게시글 작성</h2>
        <span>
          제목, 작성자, 내용을 입력하는 작성 폼입니다.
        </span>
      </div>

      <PostForm 
        onSubmit={handleCreate}
        submitLabel="등록"
      />
    </section>
  );
}

export default PostCreatePage;