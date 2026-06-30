import { PrimaryButton, TextField } from '@fluentui/react';
import * as React from 'react';
const BasicForm:React.FC<{}>=()=>{
    return(
        <>
          <form>
            <TextField
            label='Name'
            placeholder='write your Name:'/>
                <br/>
                <PrimaryButton
                text='save'
                onClick={()=>alert("saved successfully")}
                iconProps={{iconName:'save'}}
                />
                
              

        </form>
        </>
      
    )
}
export default BasicForm;