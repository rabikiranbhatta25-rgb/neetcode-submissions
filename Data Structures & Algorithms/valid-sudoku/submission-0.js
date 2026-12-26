class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
      let set= new Set();
      let newset= new Set();
      let value;
      for(let i=0;i<9;i++){
        set.clear();
        for(let j=0;j<9;j++){
           value= board[j][i]
           
           if(value==='.') continue;

           if(set.has(value)){
               return false
           }else{
            set.add(value)
           }
        }
      }
      set.clear();
      for(let i=0;i<9;i++){
        set.clear();
        for(let j=0;j<9;j++){
           value= board[i][j]
           if(value==='.') continue;
           if(set.has(value)){
               return false
           }else{
            set.add(value)
           }
        }
      }
      for(let row=0;row<9;row+=3){
        for(let column=0;column<9;column+=3){
            set.clear();
             for(let k=0;k<3;k++){
                for(let f=0;f<3;f++){
                    value=board[k+row][f+column];
                    if(value==='.') continue;
                    if(set.has(value)){
               return false
           }else{
            set.add(value)
           }
                }
             }
        }
      }
      return true;
    }
}
