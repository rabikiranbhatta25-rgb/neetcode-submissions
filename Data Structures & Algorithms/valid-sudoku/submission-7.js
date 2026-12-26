class Solution {
    isValidSudoku(board) {
        const rows= Array.from({length:9},()=>new Set());
        const column= Array.from({length:9},()=>new Set());
        const box=Array.from({length:9},()=>new Set());
        let value;
        for(let r=0;r<9;r++){
         for(let c=0;c<9;c++){
        value= board[r][c];
        if(value==='.') continue;
           let v= Math.floor(r/3)*3+Math.floor(c/3)
           if(rows[r].has(value)||column[c].has(value)||box[v].has(value)){
           return false;}
              rows[r].add(value);
              column[c].add(value);
             box[v].add(value)
         }
        }
        return true
    }
} 