import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import PathInfo from '../../../components/PathInfo/PathInfo';
import MainTitle from '../../../components/MainTitle/MainTitle';
import Subtitle from '../../../components/Subtitle/Subtitle';
import UserInfoSkeleton from '../../../components/UserInfo/UserInfoSkeleton/UserInfoSkeleton';
// Reuse the page layout so the skeleton matches UserPage exactly: shown while
// the session is restored and while the lazy page chunk loads, so there is no
// spinner before the page appears.
import pageCss from '../UserPage.module.css';

export default function UserPageSkeleton() {
  return (
    <section>
      <div className={pageCss.heading}>
        <PathInfo currentPage='Profile' />
        <div className={pageCss.titles}>
          <MainTitle as='h1'>Profile</MainTitle>
          <Subtitle>
            Reveal your culinary art, share your favorite recipe and create
            gastronomic masterpieces with us.
          </Subtitle>
        </div>
      </div>

      <div className={pageCss.content}>
        <div className={pageCss.sidebar}>
          <div className={pageCss.sidebarSkeleton} role='status'>
            <span className='visually-hidden'>Loading profile</span>
            <SkeletonTheme baseColor='#e8e8e8' highlightColor='#f4f4f4'>
              <UserInfoSkeleton />
              <Skeleton containerClassName={pageCss.buttonSkeleton} />
            </SkeletonTheme>
          </div>
        </div>
      </div>
    </section>
  );
}
