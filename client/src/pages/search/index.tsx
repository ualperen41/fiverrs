import { type FC } from "react";
import { useSearchParams } from "react-router-dom";
import { useGetAllGigs } from "../../service/gig";
import Title from "./Title";
import Loader from "../../components/loader";
import Error from "../../components/error";
import Card from "../../components/Card";

const Search: FC = () => {
  const [searchParams] = useSearchParams();

  //url deki parametrelere eiş
  const query = searchParams.get("query");
  const category = searchParams.get("category");

  // api a gönderilecek parametreleri hazırla
  const params = {
    category,
    search: query,
  };

  // api den hizmet verileri al
  const { isLoading, error, data, refetch } = useGetAllGigs(params);
  return (
    <div className="container max-sm:p-5 py-5">
      <Title {...params} />

      {isLoading ? (
        <Loader designs="my-48" />
      ) : error ? (
        <Error message={error.message} refetch={refetch} />
      ) : (
        <div className="layout">
          {data?.map((item) => (
            <Card key={item._id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Search;
