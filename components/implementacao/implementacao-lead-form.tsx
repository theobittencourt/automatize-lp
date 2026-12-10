import { FormHeader, LeadForm, PhoneField, SelectField, TextField } from "@/components/vsl/form-fields";

export const IMPLEMENTACAO_FORM_TITLE_ID = "implementacao-form-title";

// Pop-up da /implementacao: os 8 campos do Docs da copy, na mesma ordem.
export function ImplementacaoLeadForm() {
  return (
    <>
      <FormHeader
        id={IMPLEMENTACAO_FORM_TITLE_ID}
        title="Agende a sua"
        highlight="Implementação"
        after="gratuita"
        text="Preencha os dados e escolha o melhor horário. A reunião é direta: 45 minutos, online, sem compromisso."
      />
      <LeadForm thankYouPath="/implementacao/obrigado" submitLabel="Agendar minha Implementação">
        <TextField label="Nome completo" className="sm:col-span-2" required name="nome" autoComplete="name" placeholder="Seu nome" />
        <PhoneField />
        <TextField label="Nome do restaurante" required name="restaurante" placeholder="Ex.: Queens Burger" />
        <TextField label="Instagram do restaurante" required name="instagram" autoComplete="off" placeholder="@seurestaurante" />
        {/* opcional, mas destacado: é com ele que a demonstração é montada */}
        <div className="rounded-2xl border border-[#8587ff]/30 bg-[#4f4ebc]/10 p-4 sm:col-span-2">
          <TextField
            label={
              <>
                Link do cardápio <span className="font-normal text-[#9c9caa]">(opcional)</span>
              </>
            }
            name="cardapio"
            type="url"
            placeholder="Cole o link do seu cardápio"
            hint="É com ele que montamos a demonstração. Opcional, mas acelera tudo."
          />
        </div>
        <SelectField
          label="Faturamento mensal"
          name="faturamento"
          className="sm:col-span-2"
          options={["Menos de R$10 mil", "R$10–20 mil", "R$20–50 mil", "R$50–100 mil", "Acima de R$100 mil"]}
        />
        <SelectField
          label="Investe ou já investiu em anúncios?"
          name="anuncios"
          className="sm:col-span-2"
          options={["Sim, com agência", "Sim, por conta própria", "Não"]}
        />
        <TextField
          label="Melhor dia e horário para a reunião"
          className="sm:col-span-2"
          required
          name="horario"
          placeholder="Ex.: terça à tarde"
        />
      </LeadForm>
    </>
  );
}
