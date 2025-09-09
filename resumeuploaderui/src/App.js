import {
  Grid, TextField, Typography, FormControlLabel, Checkbox, Button, Box, Alert, InputLabel, MenuItem, Select,
  FormControl, FormLabel, RadioGroup, Radio, FormGroup, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Avatar
} from '@mui/material'
import { DatePicker } from '@mui/x-date-pickers';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { styled } from '@mui/system'
import { useSaveProfileMutation ,useGetResumeProfileQuery} from './services/candidateProfileApi';
import { format } from 'dayjs'
import dayjs from 'dayjs'
import './App.css'
import { useState,useEffect } from 'react';
function App() {

  //Style
  const Input = styled('input')({
    display: 'none',
  });

  const [name, setName] = useState()
  const [email, setEmail] = useState()
  const [gender, setGender] = useState()
  const [dob, setDob] = useState(null)
  const [st, setSt] = useState('')
  const [location, setLocation] = useState([])
  const [pimage, setPimage] = useState()
  const [rdoc, setRdoc] = useState()
  const [error, setError] = useState({
    status: false,
    msg: "",
    type: ""
  })
  const[candidate,setCandidate] =useState([])

  //MultiCheckBox
  const getPjl = (e) => {
    let data = location
    data.push(e.target.value)
    setLocation(data)
  }

  //Form clear
  const resetForm = () => {
    setName('')
    setEmail('')
    setDob(null)
    setSt('')
    setGender('')
    setLocation([])
    setPimage('')
    setRdoc('')
    document.getElementById('resume-form').reset()

  }

  //RTA Query
  const [saveProfile] = useSaveProfileMutation();
  const{data,isSuccess}=useGetResumeProfileQuery();
  // console.log(data);
  useEffect(()=>{
    if(data && isSuccess){
      setCandidate(data.candidate)
    }
  },[data,isSuccess])


  //HandleSubmit
  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData()
    data.append('name', name)
    data.append('email', email)
    data.append('dob', dob == null ? null : dayjs(dob).format('YYYY-MM-DD'));
    data.append('state', st)
    data.append('gender', gender)
    data.append('location', location)
    data.append('pimage', pimage)
    data.append('rdoc', rdoc)
    if (name && email) {
      const res = await saveProfile(data)
      if(res.data.status==='success'){
        setError({ status: true, msg: "Resume Upload successfully", type: "success" })
        resetForm()
      }

    } else {
      setError({ status: true, msg: "all field are requried", type: "error" })
    }
  }


  return (

    <>
      <Box className="Box" sx={{ backgroundColor: 'red', p: 2 }}>
        <Typography variant="h3" component="div" sx={{ fontWeight: 'bold' }}>ResumeUploader</Typography>
      </Box>
      <Grid container justifyContent='center'>
        <Grid item xs={5}>

          <Box component="form" sx={{ p: 3 }} noValidate id='resume-form' onSubmit={handleSubmit}>
            <TextField id='name' name='name' required fullWidth margin="normal" label="Name" onChange={(e) => { setName(e.target.value) }} />
            <TextField id='email' name='email' required fullWidth margin="normal" label="Email" onChange={(e) => { setEmail(e.target.value) }} />
            <Box m={2}>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker label="Date Of Birth" value={dob} onChange={(newValue) => { setDob(newValue) }} renderInput={(params) => <TextField {...params} />} />
              </LocalizationProvider>
            </Box>
            <FormControl fullWidth margin='normal'>
              <InputLabel id='state-select-label'>State</InputLabel>
              <Select LabelId='state-select-label' id='state-select' value={st} label='st' onChange={(e) => { setSt(e.target.value) }}>
                <MenuItem value='Odisha'>Odisha</MenuItem>
                <MenuItem value='Hyd'>Hyd</MenuItem>
                <MenuItem value='Bang'>Bang</MenuItem>
                <MenuItem value='Mub'>Mub</MenuItem>
              </Select>
            </FormControl>
            <FormControl fullWidth margin='normal'>
              <FormLabel id='gender-radio'>Gender</FormLabel>
              <RadioGroup row name='gender'>
                <FormControlLabel value='Male' control={<Radio />} label='Male' onChange={(e) => { setGender(e.target.value) }} />
                <FormControlLabel value='Female' control={<Radio />} label='Female' onChange={(e) => { setGender(e.target.value) }} />
                <FormControlLabel value='Other' control={<Radio />} label='Other' onChange={(e) => { setGender(e.target.value) }} />
              </RadioGroup>
            </FormControl>
            <FormControl component='fieldset' fullWidth margin='normal'>
              <FormLabel component='legend'>Prefered Job Location</FormLabel>
              <FormGroup row>
                <FormControlLabel control={<Checkbox />} label='Delhi' value='Delhi' onChange={(e) => getPjl(e)} />
                <FormControlLabel control={<Checkbox />} label='BBSR' value='BBSR' onChange={(e) => getPjl(e)} />
                <FormControlLabel control={<Checkbox />} label='Mumbai' value='Mumbai' onChange={(e) => getPjl(e)} />
                <FormControlLabel control={<Checkbox />} label='HYD' value='HYD' onChange={(e) => getPjl(e)} />
                <FormControlLabel control={<Checkbox />} label='Bang' value='Bang' onChange={(e) => getPjl(e)} />
              </FormGroup>
            </FormControl>
            <Stack direction='row' alignItems='center' spacing={4}>
              <label htmlFor="profile-photo">
                <Input accept="image/*" id="profile-photo" type="file" onChange={(e) => { setPimage(e.target.files[0]) }} />
                <Button variant='contained' component='span'>UploadPhoto</Button>
              </label>
              <label htmlFor="resume-file">
                <Input accept="doc/*" id="resume-file" type="file" onChange={(e) => { setRdoc(e.target.files[0]) }} />
                <Button variant='contained' component='span'>UploadResume</Button>
              </label>
            </Stack>
            <Button type="submit" variant='contained' sx={{ mt: 3, mb: 2, px: 5 }} color='error'>Submit</Button>
            {error.status ? <Alert severity={error.type}>{error.msg}</Alert> : ''}

          </Box>



        </Grid>
        <Grid item xs={7}>
          <Box display='flex' justifyContent='center' sx={{ backgroundColor: 'info.light', p: 1, m: 1 }}>
            <Typography variant='h5' component="div" sx={{ fontWeight: 'bold', color: 'white' }}>List Of Student</Typography>
          </Box>
          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 650 }} aria-label="simpleTable">
              <TableHead>
                <TableRow>
                  <TableCell align="center">Name</TableCell>
                  <TableCell align="center">Email</TableCell>
                  <TableCell align="center">DOB</TableCell>
                  <TableCell align="center">State</TableCell>
                  <TableCell align="center">Gender</TableCell>
                  <TableCell align="center">Location</TableCell>
                  <TableCell align="center">Avatar</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                { candidate.map((can,i)=>{
                  return (
                    <TableRow key={i} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                      <TableCell align="center">{can.name}</TableCell>
                      <TableCell align="center">{can.email}</TableCell>
                      <TableCell align="center">{can.dob}</TableCell>
                      <TableCell align="center">{can.state}</TableCell>
                      <TableCell align="center">{can.gender}</TableCell>
                      <TableCell align="center">{can.location}</TableCell>
                      <TableCell align="center"><Avatar src={`http://127.0.0.1:8000/.${can.pimage}`} /></TableCell>
                    </TableRow>)
                })

                }


              </TableBody>
            </Table>
          </TableContainer>
        </Grid>
      </Grid>

    </>
  );
}

export default App;
