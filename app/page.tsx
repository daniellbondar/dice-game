'use client';

import React, {useState} from 'react';
import { Box,
         Container,
         Typography,
         Slider,
         Radio,
         RadioGroup,
         FormControlLabel,
         Button,
         Alert,
         Table,
         TableBody,
         TableCell,
         TableContainer,
         TableHead,
         TableRow,
         Paper } from '@mui/material';


interface GameHistory {
  time: string;
  guess: string;
  result: number;
  isWin: boolean;
}

export default function Home() {
  const [sliderValue, setSliderValue] = useState<number>(20);
  const [choice, setChoice] = useState<string>('under');
  const [diceResilt, setDiceResult] = useState<number | null>(null);
  const [gameStatus, setGameStatus] = useState<string>('');
  const [history, setHistory] = useState<GameHistory[]>([]);



  const generateNumber = () => {
  return Math.floor(Math.random() * 100) + 1;
};



// перевірка на виграш

const checkIfWin = (result: number) => {
  if (choice === 'under') {
    return result < sliderValue;
  }

  if (choice === 'over') {
    return result > sliderValue;
  }

  return false;
}


// форматування часу

const getFormattedTime = () => {
  const now = new Date();
  const hours = now.getHours().toString().padStart(2, '0');
  const minutes = now.getMinutes().toString().padStart(2, '0');
  const seconds = now.getSeconds().toString().padStart(2, '0');
  return `${hours}:${minutes}:${seconds}`;
}



// оновлення історії ігор

const updateHistory = (result: number, isWin: boolean) => {
  const timeString = getFormattedTime();

  const guessText = choice === 'under' ? `Under ${sliderValue}` : `Over ${sliderValue}`;

  const newGame: GameHistory = {
    time: timeString,
    guess: guessText,
    result: result,
    isWin: isWin,
  };

  setHistory(prevHistory => [newGame, ...prevHistory].slice(0,10));
};



// логіка гри при натисканні кнопки PLAY

const play = () => {
  const randomNumber = generateNumber();
  setDiceResult(randomNumber);

  const isWinner = checkIfWin(randomNumber);

  if (isWinner) {
    setGameStatus('win');
  } else {
    setGameStatus('lose')
  }

  updateHistory(randomNumber, isWinner);

}



// обробники змін слайдера

const handleSliderChange = (event: Event, newValue: number | number[]) => {
setSliderValue(newValue as number);
};



// обробник зміни радіокнопок
const handleRadioChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  setChoice(event.target.value);
};

return (
  <Container maxWidth='sm' sx={{mt: '20px',
                                pb: '50px',
                                justifyItems: 'center'}}>



    {/* повідомлення про перемогу чи поразку */}

    {gameStatus === 'lose' && (
      <Alert severity='error' variant='filled' sx={{mb: 2, width: '100%'}}>
        You lost <br />
        Number was {choice === 'under' ? 'higher' : 'lower'}
        </Alert>
    )}

    {gameStatus === 'win' && (
      <Alert severity='success' variant='filled' sx={{mb: 2, width: '100%'}}>
        You won! <br />
        Number was good
      </Alert>
    )}


    {/* бокс з вибранним числом */}

    <Box sx={{
      color: 'black',
      backgroundColor: '#f5f5f5',
      height: '200px',
      width: '320px',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: '8px',
      mb: '20px',
    }}>

      <Typography variant='h1' component='div'>
        {diceResilt !== null ? diceResilt : '100'}
      </Typography>
    </Box>


    {/* вибір значення вище або нижче */}

    <Box>
       <RadioGroup row value={choice} onChange={handleRadioChange} sx={{color: 'black'}}>
          <FormControlLabel value="under"  control={<Radio color="secondary" />} label="Under" />
          <FormControlLabel value="over" control={<Radio color="secondary" />} label="Over" />
        </RadioGroup>
    </Box>

    <Box sx={{ paddingX: 2, marginBottom: 2 }}>
        
        {/* сірий бокс з цифрою, який рухається разом зі слайдером */}

        <Box sx={{ 
          position: 'relative', 
          left: `${sliderValue}%`, 
          transform: 'translateX(-50%)',
          backgroundColor: '#666', 
          color: 'white',
          padding: '4px 8px',
          width: 'fit-content',
          borderRadius: '4px',
          marginBottom: '5px',
          fontWeight: 'bold',
          fontSize: '14px',
          textAlign: 'center',
        }}>
          {sliderValue}
        </Box>
        

        {/* сам слайдер */}

        <Slider
          value={sliderValue}
          onChange={handleSliderChange}
          color="secondary"
          sx={{width: '320px'}}
          min={0}
          max={100}
          valueLabelDisplay="off" 
          marks={[
            { value: 0, label: '0' },
            { value: 20 },
            { value: 40 },
            { value: 60 },
            { value: 80 },
            { value: 100, label: '100' },
          ]}
        />
      </Box>

      {/* кнопка PLAY */}
      <Button 
        variant="contained" 
        color="secondary"
        fullWidth 
        size="large"
        onClick={play}
        sx={{ 
          backgroundColor: '#9c27b0',
          padding: '12px',
          fontSize: '16px',
          marginBottom: '40px'
        }}
      >
        PLAY
      </Button>


      {/* таблиця з історією результатів */}

      <TableContainer component={Paper} elevation={0} >
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Time</TableCell>
              <TableCell>Guess</TableCell>
              <TableCell align="right">Result</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {history.map((row, index) => (
              <TableRow key={index}>
                <TableCell>{row.time}</TableCell>
                <TableCell>{row.guess}</TableCell>
                <TableCell 
                  align="right" 
                  sx={{ 
                    color: row.isWin ? 'green' : 'red',
                    fontWeight: 'bold'
                  }}
                >
                  {row.result}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

    </Container>
  );
}









