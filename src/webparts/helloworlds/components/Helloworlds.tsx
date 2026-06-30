import * as React from 'react';
import styles from './Helloworlds.module.scss';
import type { IHelloworldsProps } from './IHelloworldsProps';
import { escape } from '@microsoft/sp-lodash-subset';
import welcomeDark from '../assets/welcome-dark.png';
import welcomeLight from '../assets/welcome-light.png';
import { IHelloworldsWebPartProps } from '../HelloworldsWebPart';
import BasicForm from './FluentControls/BasicForm';

const Helloworlds:React.FC<IHelloworldsWebPartProps>=(props)=>{
  return(
    <>
    <p>Hello world !</p>
    <BasicForm/>
    </>
  )
}
export default Helloworlds;

