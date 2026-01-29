import { Box, Button, Container, TextField, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import {
  addDataApi,
  deleteDataApi,
  editDataApi,
  getDataApi,
} from "../services/Allapi";
import Swal from "sweetalert2";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

const Home = () => {
  const [studDetails, setStudDetails] = useState({
    fullName: "",
    email: "",
    phoneNo: "",
    course: "",
  });
  const [isEdit, setIsEdit] = useState(false);

  const [userData, setUserData] = useState([]);
  console.log(userData, "sdfghjk");
  useEffect(() => {
    getAllStudData();
  }, []);

  const onAddStudDetails = async () => {
    try {
      if (
        studDetails.fullName == "" ||
        studDetails.email == "" ||
        studDetails.phoneNo == "" ||
        studDetails.course == ""
      ) {
        Swal.fire({
          title: "Fill",
          text: "Please fill the form",
          icon: "question",
        });
      } else {
        let apiRes = await addDataApi(studDetails);
        if (apiRes.status == 201) {
          getAllStudData();
          setStudDetails({
            fullName: "",
            email: "",
            phoneNo: "",
            course: "",
          });
          Swal.fire({
            title: "Success!",
            text: "Sucessfully Added",
            icon: "success",
          });

          // console.log(apiRes);
        } else {
          Swal.fire({
            title: "Failed",
            text: "Something went wromg while on adding dataaaaaaaaaaaa",
            icon: "error",
          });
        }
      }
    } catch (error) {
      Swal.fire({
        title: "Failed",
        text: "Something went wromg while on adding data",
        icon: "error",
      });
      console.log(error);
    }
  };

  const getAllStudData = async () => {
    try {
      let apiResponse = await getDataApi();

      if (apiResponse.status == 200) {
        setUserData(apiResponse.data);
        console.log(apiResponse);
      } else {
        Swal.fire({
          title: "Error Occured",
          text: "Something Went Wrong while getting data",
          icon: "error",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error Occured",
        text: "Something Went Wrong while getting data",
        icon: "error",
      });
    }
  };

  const onDeleteStud = async (id) => {
    try {
      let apiResp = await deleteDataApi(id);

      if (apiResp.status == 200) {
        Swal.fire({
          title: "Delete",
          text: "Successfully Deleted",
          icon: "success",
        });

        getAllStudData();
      } else {
        Swal.fire({
          title: "Error Occured",
          text: "Something Went Wrong while Delete Data",
          icon: "error",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error Occured",
        text: "Something Went Wrong while Delete Data",
        icon: "error",
      });
    }
  };

  const onEditClick = async (editStud) => {
    setStudDetails(editStud);
    setIsEdit(true);
  };

  const editData = async () => {
    try {
      let apiResp = await editDataApi(studDetails.id, studDetails);
      if (apiResp.status == 200) {
        Swal.fire({
          title: "Edited",
          text: "Suceessfully Edited",
          icon: "success",
        });
        getAllStudData();
         setIsEdit(false);
        setStudDetails({
          fullName: "",
          email: "",
          phoneNo: "",
          course: ""
        });

      } else {
        Swal.fire({
          title: "Error Occured",
          text: "Something Went Wrong while Editing",
          icon: "error",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error Occured",
        text: "Something Went Wrong while Editing",
        icon: "error",
      });
    }
  };

  return (
    <Container>
      <Box className="row text-center">
        <Typography variant="h5" className="fw-bold">
          Student Details Form
        </Typography>

        <TextField
          onChange={(e) =>
            setStudDetails({ ...studDetails, fullName: e.target.value })
          }
          value={studDetails.fullName}
          className="w-100"
          id="standard-basic"
          label="Full Name"
          variant="standard"
        />

        <TextField
          onChange={(e) =>
            setStudDetails({ ...studDetails, email: e.target.value })
          }
          value={studDetails.email}
          className="w-100"
          id="standard-basic"
          label="Email"
          variant="standard"
        />
        <TextField
          onChange={(e) =>
            setStudDetails({ ...studDetails, phoneNo: e.target.value })
          }
          value={studDetails.phoneNo}
          className="w-100"
          id="standard-basic"
          label="Phone Number"
          variant="standard"
        />
        <TextField
          onChange={(e) =>
            setStudDetails({ ...studDetails, course: e.target.value })
          }
          value={studDetails.course}
          className="w-100"
          id="standard-basic"
          label="Course"
          variant="standard"
        />
        <div className="my-2">
 {isEdit ? (
          <button className="btn btn-warning " onClick={editData}>
            Edit Data
          </button>
        ) : (
          <button onClick={onAddStudDetails} className="btn btn-success">
            Add
          </button>
        )}
        </div>
       
      </Box>

      <Box className="d-flex justify-content-center my-5">
        {userData.length > 0 ? (
          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
              <TableHead>
                <TableRow>
                  <TableCell>Sl No.</TableCell>
                  <TableCell align="right">Full Name</TableCell>
                  <TableCell align="right">Email</TableCell>
                  <TableCell align="right">Phone No</TableCell>
                  <TableCell align="right">Course</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {userData.map((eachStud, index) => (
                  <TableRow key={index}>
                    <TableCell component="th" scope="row">
                      {index + 1}
                    </TableCell>
                    <TableCell align="right">{eachStud.fullName}</TableCell>
                    <TableCell align="right">{eachStud.email}</TableCell>
                    <TableCell align="right">{eachStud.phoneNo}</TableCell>
                    <TableCell align="right">{eachStud.course}</TableCell>
                    <TableCell align="right">
                      <button
                        className="btn btn-warning me-2"
                        onClick={() => onEditClick(eachStud)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={() => onDeleteStud(eachStud.id)}
                      >
                        Delete
                      </button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <Typography variant="h5" className="text-cenetr">
            No Data Found
          </Typography>
        )}
      </Box>
    </Container>
  );
};

export default Home;
