<template>
  <section class="rural-section " data-aos="fade-up">
    <div class="container p-0">
      <div class="row align-items-center g-5">
        <div class="col-lg-5">
          <h2 class="title">
            La mejor conexión para <br>
            <span>El Tambo, Cauca</span>
          </h2>

          <p class="subtitle">
            Tecnología, velocidad y cobertura confiable para hogares y empresas
            que necesitan estar conectados todos los días.
          </p>

          <div class="actions d-flex gap-3 mt-4">
            <a href="#planes" class="btn btn-main">Ver planes</a>
            <a href="#contacto" class="btn btn-outline">Contáctanos</a>
          </div>
        </div>

        <div class="col-lg-7">
          <div class="image-grid">
            <div class="img-box big">
              <img src="../../../assets/img/ImagenesImax/imagentambo2.png" alt="Vista panorámica de El Tambo, Cauca">
            </div>

            <div class="img-box small">
              <img src="../../../assets/img/ImagenesImax/imagentambo1.png" alt="Parque principal de El Tambo, Cauca">
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.rural-section {
  background: #f8fafc;
  padding: 50px 0 80px;
}

.title {
  color: #111;
  font-size: 2.8rem;
  font-weight: 800;
  line-height: 1.2;
}

.title span {
  color: #2faa0a;
}

.subtitle {
  color: #6b7280;
  font-size: 1.05rem;
  margin-top: 15px;
}

.btn-main {
  background: linear-gradient(135deg, #2faa0a, #39ff14);
  border: none;
  border-radius: 30px;
  color: white;
  font-weight: 600;
  padding: 12px 24px;
  transition: 0.3s;
}

.btn-main:hover {
  box-shadow: 0 10px 20px rgba(47, 170, 10, 0.3);
  transform: translateY(-2px);
}

.btn-outline {
  border: 2px solid #2faa0a;
  border-radius: 30px;
  color: #2faa0a;
  font-weight: 600;
  padding: 12px 24px;
}

.btn-outline:hover {
  background: #2faa0a;
  color: white;
}

.image-grid {
  align-items: start;
  display: grid;
  gap: 20px;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
}

.img-box {
  border-radius: 20px;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.12);
  min-height: 0;
  overflow: hidden;
  position: relative;
}

.img-box img {
  display: block;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transition: 0.5s;
  width: 100%;
}

.img-box::after {
  background: linear-gradient(to top, rgba(0, 0, 0, 0.24), transparent);
  content: "";
  inset: 0;
  pointer-events: none;
  position: absolute;
}

.img-box:hover img {
  transform: scale(1.08);
}

.big {
  height: 390px;
}

.small {
  height: 330px;
}

.small img {
  object-position: center top;
}

@media (max-width: 992px) {
  .rural-section {
    padding: 42px 0 64px;
  }

  .title {
    font-size: clamp(2.1rem, 7vw, 2.6rem);
  }

  .image-grid {
    gap: 14px;
    grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr);
  }

  .big,
  .small {
    aspect-ratio: 4 / 3;
    height: auto;
  }
}

@media (max-width: 576px) {
  .rural-section {
    padding: 34px 0 52px;
  }

  .title {
    font-size: 2rem;
  }

  .subtitle {
    font-size: 1rem;
  }

  .actions {
    flex-wrap: wrap;
  }

  .actions .btn {
    flex: 1 1 150px;
    white-space: nowrap;
  }

  .image-grid {
    gap: 12px;
    grid-template-columns: 1fr;
  }

  .big,
  .small {
    aspect-ratio: 16 / 10;
    max-height: 260px;
  }
}
</style>
