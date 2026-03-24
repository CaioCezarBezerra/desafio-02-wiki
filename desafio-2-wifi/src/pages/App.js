import Input from '../components/Input';
import gitLogo from '../assets/logo.png';
import { Container } from './styles';
import ItemRepos from '../components/ItemRepos';
import { useState } from 'react';
import Button from '../components/Button';
import {api} from '../services/api';


function App() {

   const [currentRepos, setCurrentRepos] = useState('');
   const [repos, setRepos] = useState([]);
  
   const handleRepos = async() => {
      const {data} = await api.get(`repos/${currentRepos}`)
      if(data.id){
        setRepos(prev => [...prev, data]);
      }
   }


  return (
    <Container>
      <img src={gitLogo} width={72} height={72}/>
      <Input value={currentRepos} onChange={(e) => setCurrentRepos(e.target.value)}/>
      <Button onClick={handleRepos}/>
      {repos.map(repo => <ItemRepos key={repo.id} repo={repo} />)}
    </Container>
  );
}

export default App;
