<template>
  <div class="agendamento">
    <h2>Agende sua Consulta</h2>
    <p>Escolha o melhor dia e horário para cuidar do seu sorriso com a OdontoBem!</p>

    <form @submit.prevent="enviarAgendamento">
      <div class="campo">
        <label for="nome">Nome completo</label>
        <input type="text" id="nome" v-model="form.nome" required placeholder="Seu nome" />
      </div>

      <div class="campo">
        <label for="email">E-mail</label>
        <input type="email" id="email" v-model="form.email" required placeholder="seuemail@exemplo.com" />
      </div>

      <div class="campo">
        <label for="data">Data da consulta</label>
        <input type="date" id="data" v-model="form.data" required :min="dataAtual" />
      </div>

      <div class="campo">
        <label for="hora">Horário</label>
        <input type="time" id="hora" v-model="form.hora" required min="09:00" max="21:00" />
      </div>

      <div class="campo">
        <label for="servico">Serviço desejado</label>
        <select id="servico" v-model="form.servico" required>
          <option value="">Selecione</option>
          <option>Limpeza Dental</option>
          <option>Clareamento</option>
          <option>Implante</option>
          <option>Ortodontia</option>
          <option>Restauração</option>
        </select>
      </div>

      <button type="submit">Agendar</button>
    </form>

    <div v-if="mensagem" class="mensagem">{{ mensagem }}</div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import axios from "axios";

const form = ref({
  nome: "",
  email: "",
  data: "",
  hora: "",
  servico: "",
});

const mensagem = ref("");

const hoje = new Date();
const dataAtual = hoje.toISOString().split("T")[0];

async function enviarAgendamento() {
  const dataSelecionada = new Date(form.value.data);
  const dataHoje = new Date();
  dataHoje.setHours(0, 0, 0, 0);
  dataSelecionada.setHours(0, 0, 0, 0);

  if (dataSelecionada < dataHoje) {
    mensagem.value = "⚠️ Não é possível agendar uma data anterior à atual.";
    return;
  }

  if (form.value.hora < "09:00" || form.value.hora > "21:00") {
    mensagem.value = "⚠️ O horário deve ser entre 09:00 e 21:00.";
    return;
  }

  try {
    const resposta = await axios.post("http://localhost:5000/pacientes", form.value);

    mensagem.value = `✅ Consulta agendada com sucesso para ${form.value.data} às ${form.value.hora}.`;
    form.value = { nome: "", email: "", data: "", hora: "", servico: "" };
  } catch (erro) {
    console.error(erro);
    mensagem.value = "❌ Erro ao agendar consulta. Tente novamente.";
  }
}
</script>


<style scoped>
.agendamento {
  max-width: 700px;
  margin: 60px auto;
  padding: 40px 25px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
  text-align: center;
  transition: 0.3s;
}

.agendamento h2 {
  color: #007bff;
  margin-bottom: 10px;
  font-size: 2rem;
}

.agendamento p {
  color: #555;
  margin-bottom: 25px;
  font-size: 1.1rem;
}

form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.campo {
  text-align: left;
}

label {
  display: block;
  margin-bottom: 5px;
  font-weight: 600;
  color: #333;
}

input,
select {
  width: 100%;
  padding: 12px;
  border-radius: 10px;
  border: 1px solid #ccc;
  font-size: 1rem;
  transition: border 0.3s;
}

input:focus,
select:focus {
  border-color: #007bff;
  outline: none;
}

button {
  background: #007bff;
  color: white;
  border: none;
  padding: 14px;
  font-size: 1rem;
  border-radius: 10px;
  cursor: pointer;
  transition: 0.3s;
}

button:hover {
  background: #0056b3;
}

.mensagem {
  margin-top: 25px;
  padding: 15px;
  background: #f8f9fa;
  border-left: 5px solid #007bff;
  border-radius: 8px;
  color: #333;
  font-weight: 500;
}

/* Responsividade */
@media (max-width: 600px) {
  .agendamento {
    padding: 25px 15px;
  }

  h2 {
    font-size: 1.6rem;
  }

  input,
  select,
  button {
    font-size: 0.95rem;
  }
}
</style>
