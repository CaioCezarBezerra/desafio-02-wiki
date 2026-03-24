import React from "react";
import { ItemReposContainer } from "./styles";

function ItemRepos({ repo }) {
    return(
        <ItemReposContainer>
            <h3>{repo.name}</h3>
            <p>{repo.full_name}</p>
            <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
                Ver detalhes
            </a><br/>

            <a href="#" className="remover">Remover</a>
            <hr/>
        </ItemReposContainer>
    )
}

export default ItemRepos;