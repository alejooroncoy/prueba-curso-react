import { use, useEffect } from "react"
import { useApi } from "../hooks/useApi"

export interface GithubUser {
  login:               string;
  id:                  number;
  node_id:             string;
  avatar_url:          string;
  gravatar_id:         string;
  url:                 string;
  html_url:            string;
  followers_url:       string;
  following_url:       string;
  gists_url:           string;
  starred_url:         string;
  subscriptions_url:   string;
  organizations_url:   string;
  repos_url:           string;
  events_url:          string;
  received_events_url: string;
  type:                string;
  user_view_type:      string;
  site_admin:          boolean;
  name:                null;
  company:             null;
  blog:                string;
  location:            null;
  email:               null;
  hireable:            null;
  bio:                 null;
  twitter_username:    null;
  public_repos:        number;
  public_gists:        number;
  followers:           number;
  following:           number;
  created_at:          Date;
  updated_at:          Date;
}

export interface GithubRepo {
  id:                          number;
  node_id:                     string;
  name:                        string;
  full_name:                   string;
  private:                     boolean;
  owner:                       Owner;
  html_url:                    string;
  description:                 null | string;
  fork:                        boolean;
  url:                         string;
  forks_url:                   string;
  keys_url:                    string;
  collaborators_url:           string;
  teams_url:                   string;
  hooks_url:                   string;
  issue_events_url:            string;
  events_url:                  string;
  assignees_url:               string;
  branches_url:                string;
  tags_url:                    string;
  blobs_url:                   string;
  git_tags_url:                string;
  git_refs_url:                string;
  trees_url:                   string;
  statuses_url:                string;
  languages_url:               string;
  stargazers_url:              string;
  contributors_url:            string;
  subscribers_url:             string;
  subscription_url:            string;
  commits_url:                 string;
  git_commits_url:             string;
  comments_url:                string;
  issue_comment_url:           string;
  contents_url:                string;
  compare_url:                 string;
  merges_url:                  string;
  archive_url:                 string;
  downloads_url:               string;
  issues_url:                  string;
  pulls_url:                   string;
  milestones_url:              string;
  notifications_url:           string;
  labels_url:                  string;
  releases_url:                string;
  deployments_url:             string;
  created_at:                  Date;
  updated_at:                  Date;
  pushed_at:                   Date;
  git_url:                     string;
  ssh_url:                     string;
  clone_url:                   string;
  svn_url:                     string;
  homepage:                    null | string;
  size:                        number;
  stargazers_count:            number;
  watchers_count:              number;
  language:                    null | string;
  has_issues:                  boolean;
  has_projects:                boolean;
  has_downloads:               boolean;
  has_wiki:                    boolean;
  has_pages:                   boolean;
  has_discussions:             boolean;
  forks_count:                 number;
  mirror_url:                  null;
  archived:                    boolean;
  disabled:                    boolean;
  open_issues_count:           number;
  license:                     null;
  allow_forking:               boolean;
  is_template:                 boolean;
  web_commit_signoff_required: boolean;
  topics:                      string[];
  visibility:                  Visibility;
  forks:                       number;
  open_issues:                 number;
  watchers:                    number;
  default_branch:              string;
}

export interface Owner {
  login:               Login;
  id:                  number;
  node_id:             NodeID;
  avatar_url:          string;
  gravatar_id:         string;
  url:                 string;
  html_url:            string;
  followers_url:       string;
  following_url:       string;
  gists_url:           string;
  starred_url:         string;
  subscriptions_url:   string;
  organizations_url:   string;
  repos_url:           string;
  events_url:          string;
  received_events_url: string;
  type:                Type;
  user_view_type:      Visibility;
  site_admin:          boolean;
}

export type Login = "richard-osorio-rios";

export type NodeID = "U_kgDOBpoBJA";

export type Type = "User";

export type Visibility = "public";

const fetcherGithubUser = new Promise<GithubUser>(async (resolve, reject) => {
  setTimeout(() => {
    resolve({
      login: 'richard-osorio-rios',
    } as GithubUser)
  }, 5000)
})


export const MyGithub = () => {
  const data = use(fetcherGithubUser as Promise<GithubUser>)
  
  console.log(data)
  // const { data: repos, fetchData: fetchRepos } = useApi<GithubRepo[]>(data?.repos_url ?? '');


  // useEffect(() => {
  //   if (data?.repos_url) {
  //     fetchRepos()
  //   }
  // }, [data?.repos_url])

  return (
    <section className="max-w-2xl mx-auto p-6 bg-white dark:bg-gray-900 rounded-lg shadow-lg">
      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 border-b border-gray-200 pb-2">Mi Github</h3>
      {/* {data && (
        <div className="flex flex-col items-center gap-4">
          <img
            src={data.avatar_url}
            alt={data.login}
            width={96}
            height={96}
            className="rounded-full shadow border-2 border-gray-300 dark:border-gray-800"
          />
          <div className="text-center w-full">
            <a
              href={data.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-lg font-semibold text-blue-600 dark:text-blue-400 hover:underline"
            >
              @{data.login}
            </a>
            <p className="text-gray-600 dark:text-gray-400 mt-1">{data.name ?? <span className="italic text-gray-400">N/A</span>}</p>
            <div className="flex flex-wrap justify-center gap-4 mt-4 text-sm text-gray-700 dark:text-gray-200 border-b border-gray-200 dark:border-gray-800 pb-2">
              <span><strong>Seguidores:</strong> {data.followers}</span>
              <span><strong>Siguiendo:</strong> {data.following}</span>
              <span><strong>Repositorios públicos:</strong> {data.public_repos}</span>
            </div>
            <div className="flex flex-wrap justify-center gap-4 my-2 text-gray-600 dark:text-gray-400">
              <span>
                <strong>Blog:</strong>{" "}
                {data.blog ? (
                  <a
                    href={data.blog}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    {data.blog}
                  </a>
                ) : (
                  <span className="italic">N/A</span>
                )}
              </span>
              <span>
                <strong>Bio:</strong>{" "}
                {data.bio ? (
                  <span className="">{data.bio}</span>
                ) : (
                  <span className="italic">N/A</span>
                )}
              </span>
            </div>
          </div>
          {repos && repos.length > 0 && (
            <div className="w-full mt-6">
              <h4 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white border-b border-gray-200 dark:border-gray-800 pb-1">Repositorios Públicos</h4>
              <ul className="space-y-4">
                {repos.map((repo) => (
                  <li key={repo.id} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 shadow hover:shadow-md transition-shadow duration-150">
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-medium text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      {repo.name}
                    </a>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">{repo.description ?? <span className="italic">Sin descripción</span>}</p>
                    <div className="flex flex-wrap gap-3 text-xs text-gray-500 dark:text-gray-400 mt-2">
                      <span>
                        <strong>Lenguaje:</strong> {repo.language ?? "N/A"}
                      </span>
                      <span>
                        <strong>⭐</strong> {repo.stargazers_count}
                      </span>
                      <span>
                        <strong>🍴</strong> {repo.forks_count}
                      </span>
                      <span>
                        <strong>Actualizado:</strong>{" "}
                        {new Date(repo.updated_at).toLocaleDateString()}
                      </span>
                      <span>
                        <strong>Visibilidad:</strong>{" "}
                        {repo.visibility ?? "N/A"}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )} */}
    </section>
  )
}