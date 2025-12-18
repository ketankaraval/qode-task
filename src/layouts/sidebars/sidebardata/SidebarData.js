// import * as Icon from 'react-feather';
// import Dashboard from '../../../assets/img/icons/dashboard.svg'
import Portfolio from '../../../assets/img/icons/portfolio.svg'
import Experimental from '../../../assets/img/icons/experiment.svg'
import Archive from '../../../assets/img/icons/archive.svg'
import Refer from '../../../assets/img/icons/refer.svg'
import Gift from '../../../assets/img/icons/gift.svg'
import Home from '../../../assets/img/icons/home3.svg'
import Users from '../../../assets/img/icons/users1.svg'

// const activeMenu = sessionStorage.getItem('menuActive');
// const userMenu = JSON.parse(activeMenu);


const SidebarData = [
  {
    title: 'Home',
    href: '/',
    id: 1,
    suffixColor: 'bg-primary text-dark-white',
    icon: Home,
  },
  {
    title: 'Portfolios',
    href: '/portfolio',
    id: 2,
    suffixColor: 'bg-info text-dark-white',
    icon: Portfolio,
  },
  {
    title: 'Experimentals',
    href: '#',
    id: 3,
    suffixColor: 'bg-info text-dark-white',
    icon: Experimental,
  },
  {
    title: 'Slack Archives',
    href: '#',
    id: 4,
    suffixColor: 'bg-info text-dark-white',
    icon: Archive,

  },
  {
    title: 'Refer a friend',
    href: '#',
    id: 2,
    suffixColor: 'bg-info text-dark-white',
    icon: Refer,
  },
  {
    title: 'Gift a subscription',
    href: '#',
    id: 2,
    suffixColor: 'bg-info text-dark-white',
    icon: Gift,
  },
  {
    title: 'Account',
    href: '#',
    id: 2,
    suffixColor: 'bg-info text-dark-white',
    icon: Users,
  },
];


export default SidebarData;
