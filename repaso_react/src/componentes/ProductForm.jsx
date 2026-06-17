import React, { useState } from 'react';
import './ProductForm.css';

function ProductForm() {

    const [nombre, setNombre] = useState('');
    const [descripcion, setDescripcion] = useState('');
    const [precio, setPrecio] = useState('');
    const [categoria, setCategoria] = useState('');
    const [stock, setStock] = useState('');
    const [imagen, setImagen] = useState(null);
    const [visualizacion, setVisualizacion] = useState('');
    const [errores, setErrores] = useState({});
    const [productos, setProductos] = useState([]);

    const validarFormulario = () => {

        let nuevosErrores = {};

        if (nombre.trim() === '') {
            nuevosErrores.nombre = 'El nombre es obligatorio';
        }

        if (descripcion.trim() === '') {
            nuevosErrores.descripcion = 'La descripción es obligatoria';
        }

        if (precio === '') {
            nuevosErrores.precio = 'El precio es obligatorio';
        } else if (precio <= 0) {
            nuevosErrores.precio = 'El precio debe ser mayor a 0';
        }

        if (stock === '') {
            nuevosErrores.stock = 'El stock es obligatorio';
        } else if (stock < 0) {
            nuevosErrores.stock = 'El stock debe ser mayor o igual a 0';
        }

        if (categoria === '') {
            nuevosErrores.categoria = 'Debe seleccionar una categoría';
        }

        if (!imagen) {
            nuevosErrores.imagen = 'Debe seleccionar una imagen';
        }

        setErrores(nuevosErrores);

        return Object.keys(nuevosErrores).length === 0;
    };

    const verImagen = (e) => {

        const archivo = e.target.files[0];

        if (!archivo) return;

        if (archivo.size > 2 * 1024 * 1024) {

            setErrores({
                ...errores,
                imagen: 'La imagen supera el tamaño permitido de 2MB'
            });

            return;
        }

        setImagen(archivo);
        setVisualizacion(URL.createObjectURL(archivo));
    };

    const guardarProducto = (e) => {

        e.preventDefault();

        if (validarFormulario()) {

            const nuevoProducto = {
                nombre,
                descripcion,
                precio,
                categoria,
                stock,
                visualizacion
            };

            setProductos([...productos, nuevoProducto]);

            setNombre('');
            setDescripcion('');
            setPrecio('');
            setCategoria('');
            setStock('');
            setImagen(null);
            setVisualizacion('');
            setErrores({});
        }
    };

    const eliminarProducto = (index) => {

        const confirmar = window.confirm(
            '¿Desea eliminar este producto?'
        );

        if (confirmar) {

            const nuevaLista = productos.filter(
                (_, i) => i !== index
            );

            setProductos(nuevaLista);
        }
    };

    return (

        <div className='contenedor'>

            <header className="hero">
                <div className="hero-overlay">

        <div className="hero-texto">

            <h1>TecnoStore</h1>

            <p>
                Los mejores productos tecnológicos
            </p>

        </div>

    </div>

</header>

            <div className="panel-superior">

                <div className="formulario-panel">

                    <div className="contador">
                        Productos Registrados: {productos.length}
                    </div>

                    <form onSubmit={guardarProducto}>

                        <label>Nombre del producto</label>

                        <input
                            type='text'
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                        />

                        {errores.nombre &&
                            <p className='error'>{errores.nombre}</p>
                        }

                        <label>Descripción</label>

                        <textarea
                            value={descripcion}
                            onChange={(e) => setDescripcion(e.target.value)}
                        ></textarea>

                        {errores.descripcion &&
                            <p className='error'>{errores.descripcion}</p>
                        }

                        <label>Precio</label>

                        <input
                            type='number'
                            value={precio}
                            onChange={(e) => setPrecio(e.target.value)}
                        />

                        {errores.precio &&
                            <p className='error'>{errores.precio}</p>
                        }

                        <label>Stock</label>

                        <input
                            type='number'
                            value={stock}
                            onChange={(e) => setStock(e.target.value)}
                        />

                        {errores.stock &&
                            <p className='error'>{errores.stock}</p>
                        }

                        <label>Categoría</label>

                        <select
                            value={categoria}
                            onChange={(e) => setCategoria(e.target.value)}
                        >
                            <option value="">Seleccione</option>
                            <option value="Notebook">Notebook</option>
                            <option value="MotherBoard">MotherBoard</option>
                            <option value="Tarjeta Gráfica">Tarjeta Gráfica</option>
                        </select>

                        {errores.categoria &&
                            <p className='error'>{errores.categoria}</p>
                        }

                        <label>Imagen del producto</label>

                        <input
                            type="file"
                            accept='image/*'
                            onChange={verImagen}
                        />

                        {errores.imagen &&
                            <p className='error'>{errores.imagen}</p>
                        }

                        {visualizacion && (

                            <div>

                                <h3>Vista Previa</h3>

                                <img
                                    src={visualizacion}
                                    alt="visualizacion"
                                    className='visualizacion'
                                />

                            </div>

                        )}

                        <button type="submit">
                            Guardar Producto
                        </button>

                    </form>

                </div>

                <div className="resumen-panel">

                    <h2>Resumen de Inventario</h2>

                    <p>
                        <strong>Productos:</strong> {productos.length}
                    </p>

                    <p>
                        <strong>Stock Total:</strong>{" "}
                        {
                            productos.reduce(
                                (total, producto) =>
                                    total + Number(producto.stock),
                                0
                            )
                        }
                    </p>

                    <h3>Existencias</h3>

                    {
                        productos.length === 0
                            ? <p>No hay productos registrados.</p>
                            : productos.map((producto, index) => (

                                <div
                                    className="stock-item"
                                    key={index}
                                >
                                    <span>{producto.nombre}</span>

                                    <strong>
                                        {producto.stock} und
                                    </strong>
                                </div>

                            ))
                    }

                </div>

            </div>


            <hr />

            <h2>Productos Registrados</h2>

            <div className='lista-productos'>

                {productos.map((producto, index) => (

                    <div className="card" key={index}>

                        <img
                            src={producto.visualizacion}
                            alt={producto.nombre}
                        />

                        <h3>{producto.nombre}</h3>

                        <p>{producto.descripcion}</p>

                        <p className="precio">
                            ${producto.precio}
                        </p>

                        <span className="categoria">
                            {producto.categoria}
                        </span>

                        <p>
                            Stock: {producto.stock} unidades
                        </p>

                        <button
                            onClick={() =>
                                eliminarProducto(index)
                            }
                        >
                            Eliminar
                        </button>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default ProductForm;