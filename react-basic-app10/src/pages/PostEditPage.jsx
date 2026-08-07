import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { getPost, updatePost } from "../api/posts";
import ErrorMessage from "../components/ErrorMessage";
import LoadingMessage from "../components/LoadingMessage";
import PostForm from "../components/PostForm";
import { queryKeys } from "../constants/queryKeys";

function PostEditPage() {

// 1. 작성되어있던 게시글을 수정하는 것임..
// 2. 기존 작성된 내용을 조회 해야합니다. -->  useQuery
// 3. 내용을 바꾸고 새롭게 update를 해야합니다. --> useMutation

// useQuery로 작성되어있던 게시글을 조회 할 것임.
// url로 지정되어있는 /posts/1, /posts/2 등등 뒤에 숫자 (postId)를 가져와야함.
// 헤딩 postId로 게시글을 조회 해야합니다.
// isPending 활용해야 에러 안나는거 저번에 확인했으니 활용.
// 조회한 뒤에 아래 div에 나타내기만 하기.
// span, p 태그만 써서.
  const { postId } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    data: post,
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: queryKeys.post(postId),
    queryFn: () => getPost(postId),
    enabled: Boolean(postId),
  });

  // 함수 1개
  // 아래 mutation을 실행하는 함수, formValues를 매개변수로 받아서 넘겨줘야 함.
  // mutation --> 타겟: updatePost, 성공/실패시 출력은 동일 
  const updateMutation = useMutation({
    mutationFn: updatePost,
    onSuccess: (updatedPost) => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.posts,
      });

      queryClient.invalidateQueries({
        queryKey: queryKeys.post(postId),
      });

      toast.success("게시글이 수정되었습니다.");
      navigate(`/posts/${updatedPost.id}`);
    },
    onError: () => {
      toast.error("게시글을 수정하지 못했습니다.");
    },
  });

  const handleUpdate = (formValues) => {
    updateMutation.mutate({
      postId,
      ...formValues,
    });
  };

  if (isPending) {
    return (
      <section className="page">
        <LoadingMessage message="수정할 게시글을 불러오는 중입니다." />
      </section>
    );
  }

  if (isError) {
    return (
      <section className="page">
        <ErrorMessage
          message={error.message || "수정할 게시글을 불러오지 못했습니다."}
        />
      </section>
    );
  }

  return (
    <section className="page">
      <div className="pageHeader">
        <p>Edit</p>
        <h2>게시글 수정</h2>
        <span>
          기존 게시글 내용을 수정한 뒤 저장합니다.
        </span>
      </div>

      <PostForm
        initialValues={post}
        submitLabel="수정 완료"
        isSubmitting={updateMutation.isPending}
        onSubmit={handleUpdate}
        onCancel={() => navigate(`/posts/${postId}`)}
      />
    </section>
  );
}

export default PostEditPage;