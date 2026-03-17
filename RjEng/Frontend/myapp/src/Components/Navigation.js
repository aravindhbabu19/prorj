import React from 'react'
import { Link } from 'react-router-dom'

const Navigation = () => {
  return (
    <div class=''>
        <nav class="navbar navi navbar-dark text-white navbar-expand-lg">
            <Link class='text-decoration-none' to={'/'}>
                <img src='./Images/logo1.jpeg' alt='' height={100} width={100} class='rounded'/>
            </Link>
            <Link class='text-decoration-none ' to={'/'}>
                <a class="navbar-brand nav-link ms-2" href="# ">Rj Engineering</a>
            </Link>
            <button type="button" class="navbar-toggler text-dark" data-bs-toggle="collapse" data-bs-target="#ull">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="ull">
                <ul class="navbar-nav ms-auto">
                    <Link class='text-decoration-none' to={'/'}>
                       <li class="nav-item ms-1 me-5"><a class="nav-link " href="#home">Home</a></li>
                    </Link>
                    <Link class='text-decoration-none ' to={'/About'}>
                       <li class="nav-item ms-1 me-5"><a class="nav-link " href="#about">About</a></li>
                    </Link>
                    <Link class='text-decoration-none' to={'/Courses'}>
                       <li class="nav-item ms-1 me-5"><a class="nav-link " href="#services">Services</a></li>
                    </Link>
                    <Link class='text-decoration-none' to={'/Faculty'}>
                       <li class="nav-item ms-1 me-5"><a class="nav-link " href="#project">Projects</a></li>
                    </Link>
                    {/* <Link class='text-decoration-none' to={'/Gallery'}>
                       <li class="nav-item ms-1 me-5"><a class="nav-link text-dark" href="">Gallery</a></li>
                    </Link> */}
                    <Link class='text-decoration-none' to={'/Contact'}>
                       <li class="nav-item ms-1 me-5"><a class="nav-link " href="#contact">Contact</a></li>
                    </Link>

                </ul>
            </div>
        </nav>
        {/* <nav class="navbar navbar-expand-lg navbar-light bg-light">
            <a class="navbar-brand" href="#">Navbar</a>
            <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>

            <div class="collapse navbar-collapse" id="navbarSupportedContent">
                <ul class="navbar-nav mr-auto">
                <li class="nav-item active">
                    <a class="nav-link" href="#">Home <span class="sr-only">(current)</span></a>
                </li>
                <li class="nav-item">
                    <a class="nav-link" href="#">Link</a>
                </li>
                <li class="nav-item dropdown">
                    <a class="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                    Dropdown
                    </a>
                    <div class="dropdown-menu" aria-labelledby="navbarDropdown">
                    <a class="dropdown-item" href="#">Action</a>
                    <a class="dropdown-item" href="#">Another action</a>
                    <div class="dropdown-divider"></div>
                    <a class="dropdown-item" href="#">Something else here</a>
                    </div>
                </li>
                <li class="nav-item">
                    <a class="nav-link disabled" href="#">Disabled</a>
                </li>
                </ul>
                <form class="form-inline my-2 my-lg-0">
                <input class="form-control mr-sm-2" type="search" placeholder="Search" aria-label="Search" />
                <button class="btn btn-outline-success my-2 my-sm-0" type="submit">Search</button>
                </form>
  </div>
        </nav> */}
    </div>
  )
}

export default Navigation
