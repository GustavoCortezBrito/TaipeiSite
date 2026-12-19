"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButtonTracked from "@/components/WhatsAppButtonTracked";
import ContactSection from "@/components/ContactSection";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef } from "react";
import Image from "next/image";
import { Leaf, Sandwich, UtensilsCrossed, Coffee, Salad, ShoppingBag, Beer, Wine, Droplets, Cookie, Soup, Croissant, ChevronLeft, ChevronRight } from "lucide-react";

interface MenuItem {
  name: string;
  description?: string;
  price?: string | { [key: string]: string };
}
interface MenuSection {
  title: string;
  subtitle?: string;
  items: MenuItem[];
}
interface MenuCategory {
  id: string;
  label: string;
  icon: React.ElementType;
  sections: MenuSection[];
}
const menuData: MenuCategory[] = [
  {
    id: "curadoria", label: "Curadoria da Casa", icon: Leaf,
    sections: [{
      title: "Curadoria Especial da Casa",
      subtitle: "Sinta o equilíbrio perfeito entre aroma, cor e sabor oriental no Taipei!",
      items: [
        { name: "Salada de Tofu", description: "Mix de folhas com tofu, tempero artesanal feito na casa e tostado na chapa.", price: "R$ 38" },
        { name: "Jiaozi - Guiozas", description: "Cozido a vapor e grelhado.", price: { "Suíno (6 unidades)": "R$ 44", "Legumes": "R$ 44" } },
        { name: "Guabao - Bao Taipei", description: "Receita afetiva e autoral da proprietária, nascida em Taipei. Panceta cozida por mais de 10 horas com especiarias e shaoxing wine, finalizada com amendoim, acelga e coentro.", price: "R$ 34" },
        { name: "Guabao - Bao de Carne", description: "Bao recheado com carne bovina desfiada, amendoim, coentro e acelga.", price: "R$ 34" },
        { name: "Guabao - Bao de Shitake", description: "Bao recheado com shitake marinado no tempero da casa, finalizado com azeite e coentro.", price: "R$ 36" },
        { name: "Guabao - Mini Baos (3 unidades)", description: "Seleção de 3 mini baos da casa: pancetta, carne desfiada e shitake.", price: "R$ 48" },
      ],
    }],
  },
  {
    id: "sanduiches", label: "Sanduíches", icon: Sandwich,
    sections: [{
      title: "Sanduíches",
      subtitle: "Todos os pães são artesanais e com fermentação natural",
      items: [
        { name: "Taipei", description: "Pão ciabatta, bife de filé mignon suíno empanado com panko, repolho finamente picado, maionese da casa.", price: "R$ 42" },
        { name: "Parma e Rúcula", description: "Presunto parma, rúcula, tomate italiano assado, mussarela de búfala, com pão ciabatta selado na manteiga.", price: "R$ 42" },
        { name: "Shitake com Berinjela Defumada", description: "Shitake salteado, pasta de berinjela (babaganoush), tomate, hortelã e alface no pão baguette.", price: "R$ 42" },
        { name: "De Carne", description: "Pão baguette, carne ao vinho desfiada, vinagrete agridoce, mussarela gratinada e maionese da casa.", price: "R$ 45" },
        { name: "Peito de Peru", description: "Pão de forma sem bordas, peito de peru, ricota, alface e tomate. *Acompanha mix de folhas.", price: "R$ 32" },
      ],
    }],
  },
  {
    id: "omeletes", label: "Omeletes", icon: UtensilsCrossed,
    sections: [{
      title: "Omeletes",
      subtitle: "Uma opção leve, saborosa e versátil para qualquer momento do dia.",
      items: [
        { name: "Mediterrâneo", description: "Bacon em cubos, mussarela, azeitonas e tomate cereja.", price: "R$ 30" },
        { name: "Mandarim Veggie", description: "Cenoura, abobrinha, shoyu e gergelim.", price: "R$ 28" },
        { name: "Shitake Imperial", description: "Shitake, parmesão, finalizado com cebolinha.", price: "R$ 38" },
        { name: "Cremoso com Bacon", description: "Parmesão, nata e cubos de bacon crocante.", price: "R$ 30" },
      ],
    }],
  },
  {
    id: "brunch", label: "Brunch", icon: Coffee,
    sections: [
      {
        title: "Brunch Especial Taipei",
        subtitle: "Sábado e Domingo — das 10h às 13h · Aos finais de semana não fazemos reservas",
        items: [
          { name: "Brunch Taipei", description: "Mini croissants puros, mini pão de queijo, fatia de bolo, fatia de pão de campanha, maçã, fatias de mussarela, fatias de presunto, ramekin de manteiga, ramekin de geleia (do nosso empório), suco de laranja, café com leite ou chocolate quente." },
        ],
      },
      {
        title: "Adicionais Brunch",
        items: [
          { name: "Porção de Shitake na Manteiga", price: "R$ 12" },
          { name: "Iogurte Natural com Granola", price: "R$ 8" },
          { name: "Ovo Estalado", price: "R$ 7" },
          { name: "Ovo Pochê ou Cremoso c/ Nata", price: "R$ 7" },
          { name: "Fatias de Bacon Crocante", price: "R$ 10" },
          { name: "Pão sem Glúten", price: "R$ 5" },
          { name: "Pesto de Beterraba", price: "R$ 5" },
        ],
      },
    ],
  },
  {
    id: "croissant", label: "Croissant", icon: Croissant,
    sections: [
      {
        title: "Croissant",
        items: [
          { name: "Mussarela", price: "R$ 24" },
          { name: "Presunto e Mussarela", price: "R$ 26" },
          { name: "Salame e Mussarela", price: "R$ 30" },
          { name: "Chocolate (Nutella)", price: "R$ 28" },
          { name: "Sem recheio", price: "R$ 15" },
        ],
      },
      {
        title: "Adicionais no Croissant",
        items: [
          { name: "Ovo Estalado", price: "R$ 7" },
          { name: "Ovo Pochê ou Cremoso c/ Nata", price: "R$ 7" },
          { name: "Fatias de Bacon Crocante", price: "R$ 10" },
        ],
      },
    ],
  },
  {
    id: "bruschettas", label: "Bruschettas", icon: Soup,
    sections: [{
      title: "Bruschettas",
      subtitle: "Pão campanha selado na chapa com manteiga",
      items: [
        { name: "Caprese", description: "Mussarela de búfala, tomate confit, rúcula e pesto de manjericão.", price: "R$ 39" },
        { name: "Ovo Mexido com Bacon", description: "Ovo cremoso com nata e queijo gouda, coberto com bacon crocante.", price: "R$ 36" },
        { name: "Shitake", description: "Shitake salteado com manteiga, tomate confit e lascas de queijo.", price: "R$ 39" },
        { name: "Parma e Figo", description: "Presunto parma, queijo gorgonzola, figos e mel, finalizado com brotos de beterraba.", price: "R$ 48" },
      ],
    }],
  },
  {
    id: "toastes", label: "Toastes", icon: Sandwich,
    sections: [{
      title: "Toastes",
      subtitle: "Finalizados no forno",
      items: [
        { name: "Presunto e Queijo", description: "Pão de forma, presunto, queijo mussarela e lascas de queijo gouda.", price: "R$ 28" },
        { name: "Toast de Ovo", description: "Presunto, mussarela e ovo sobre pão de forma.", price: "R$ 34" },
        { name: "Peito de Peru e Queijo", description: "Peito de peru e queijo gouda em pão de forma.", price: "R$ 30" },
        { name: "Croque Monsieur", description: "Presunto, mostarda Dijon, bechamel e queijo gratinado.", price: "R$ 38" },
        { name: "Trocas - Pão sem Glúten", price: "R$ 5" },
      ],
    }],
  },
  {
    id: "petiscos", label: "Petiscos", icon: UtensilsCrossed,
    sections: [{
      title: "Petiscos",
      subtitle: "Delícias para Beliscar",
      items: [
        { name: "Tábua de Frios", description: "Salame, gorgonzola, mussarela, ovo de codorna, azeitona e peito de peru.", price: "R$ 74" },
        { name: "Bolinho de Bacalhau", description: "Porção com 4 unidades (200g), feito com bacalhau, batata e salsa.", price: "R$ 49" },
        { name: "Bolinho de Aipim com Carne Seca", description: "Porção com 4 unidades (200g).", price: "R$ 42" },
        { name: "Pastéis - Carne na cerveja preta", price: "R$ 36" },
        { name: "Pastéis - Queijo (50% mussarela e 50% gruyère)", price: "R$ 39" },
        { name: "Cesta de Pães", description: "Cesta de pães servida com tomates confitados com pesto de manjericão e queijo mussarela de búfala (4 fatias de pão baguette).", price: "R$ 42" },
        { name: "Crocantes", description: "Batata frita ou polenta (250g), servidos com maionese da casa.", price: "R$ 26" },
        { name: "Opção Kids - Mini Hambúrguer com Fritas", description: "Maionese da casa, hambúrguer, alface e tomate.", price: "R$ 39" },
      ],
    }],
  },
  {
    id: "salgados", label: "Salgados", icon: Cookie,
    sections: [{
      title: "Salgados",
      subtitle: "Massa artesanal, recheios únicos",
      items: [
        { name: "Quiche", description: "Opções: 4 queijos, alho-poró ou lorraine.", price: "R$ 19" },
        { name: "Pão de Queijo", description: "Cesta com 5 unidades de pão de queijo artesanal (20g cada).", price: "R$ 18" },
        { name: "Coxinha", description: "Coxinha de frango com massa leve e recheio cremoso.", price: "R$ 12" },
        { name: "Empanados - Saltenha / Frango / Linguiça Blumenau / Caprese", price: "R$ 14 cada" },
      ],
    }],
  },
  {
    id: "saladas", label: "Saladas", icon: Salad,
    sections: [
      {
        title: "Saladas",
        subtitle: "Ingredientes frescos, equilíbrio ideal",
        items: [
          { name: "Salada de Frango", description: "Alface americana, frango grelhado, ovo e lascas de parmesão, servida com molho Caesar (sem anchova).", price: "R$ 38" },
          { name: "Salada Rúcula & Parma", description: "Rúcula fresca com presunto parma e tempero especial.", price: "R$ 42" },
          { name: "Salada Taipei", description: "Mix de folhas com filé mignon suíno à moda Taipei.", price: "R$ 40" },
          { name: "Mix de Folhas Verdes", price: "R$ 25" },
        ],
      },
      {
        title: "Proteínas para acompanhar",
        subtitle: "Escolha a sua proteína para acompanhar a sua salada!",
        items: [
          { name: "Frango", price: "R$ 15" },
          { name: "Filé Mignon", price: "R$ 25" },
          { name: "Salmão", price: "R$ 30" },
        ],
      },
    ],
  },
  {
    id: "tortas", label: "Tortas & Doces", icon: Cookie,
    sections: [{
      title: "Tortas e Doces",
      subtitle: "Doçura na medida certa",
      items: [
        { name: "Tortas Tradicionais", description: "Pavê de Nozes | Limão c/ Merengue Assado | Trufada de Cacau 50% | Prestígio | Ninho c/ Doce de Leite | Mousse de Limão c/ Ganache de Chocolate | Cheesecake de Frutas Vermelhas", price: "R$ 26" },
        { name: "Snickers", description: "Chocolate 63%, castanha de caju, leite de coco, amendoim à base de farinha de arroz.", price: "R$ 28" },
        { name: "Avelã", description: "Castanha de caju, girassol, cacau 100%, avelã à base de aveia (sem açúcar).", price: "R$ 28" },
        { name: "Bolo do Dia", price: "R$ 16" },
        { name: "Cookie de Chocolate", price: "R$ 14" },
        { name: "Brigadeiro Tradicional", price: "R$ 6" },
      ],
    }],
  },
  {
    id: "cafes", label: "Cafés", icon: Coffee,
    sections: [
      {
        title: "Cafés",
        subtitle: "Grãos selecionados, aromas perfeitos",
        items: [
          { name: "Espresso", description: "Clássico café puro.", price: { "P": "R$ 10", "M": "R$ 14" } },
          { name: "Carioca", description: "Clássico café puro.", price: { "P": "R$ 10", "M": "R$ 14" } },
          { name: "Café Latte", description: "Café com leite.", price: { "P": "R$ 12", "M": "R$ 18" } },
          { name: "Descafeinado", price: { "Pequeno": "R$ 14", "Grande": "R$ 17" } },
          { name: "Capuccino Brasileiro", description: "Cremoso e reconfortante, com leite vaporizado, chocolate e canela.", price: { "P": "R$ 14", "G": "R$ 20" } },
          { name: "Capuccino Italiano", description: "Cremoso e reconfortante, com leite vaporizado e espuma.", price: { "P": "R$ 12", "G": "R$ 19" } },
          { name: "Chocolate Quente", price: { "P": "R$ 14", "G": "R$ 20" } },
          { name: "Capuccino Avelã", price: "R$ 24" },
          { name: "Café Mocha", price: "R$ 24" },
          { name: "Caramel Mocha", price: "R$ 24" },
          { name: "Nutella Coffee", price: "R$ 26" },
        ],
      },
      {
        title: "Trocas",
        items: [
          { name: "Descafeinado", price: "R$ 7" },
          { name: "Leite Vegetal", price: "R$ 5" },
        ],
      },
      {
        title: "Adicionais",
        items: [
          { name: "Leite Integral", price: "R$ 4" },
          { name: "Leite Vegetal", price: "R$ 4,50" },
          { name: "Chantilly", price: "R$ 6" },
        ],
      },
      {
        title: "Cafés Filtrados",
        items: [
          { name: "Taipei Especial - 82-83 pt (SCAA)", description: "Café suave e equilibrado, com notas de baunilha, chocolate ao leite e malte.", price: "R$ 15" },
          { name: "Microlotes - TAIPEI ESSENCE 85-86 pt", description: "Notas de caldo de cana e amendoado, com acidez leve e corpo suave.", price: "R$ 17" },
          { name: "Microlotes - TAIPEI AUDAZ 87+ pt", description: "Frutas amarelas e especiarias, com sabor marcante e corpo forte.", price: "R$ 19" },
        ],
      },
    ],
  },
  {
    id: "gelados", label: "Café Gelado & Matchas", icon: Droplets,
    sections: [{
      title: "Café Gelado, Frapês & Matchas",
      items: [
        { name: "Café Ice Chocolatto", description: "Café espresso batido com leite, gelo e calda de chocolate.", price: "R$ 22" },
        { name: "Café Ice Cappuccino", description: "Café espresso batido com leite, gelo, canela e calda de chocolate.", price: "R$ 22" },
        { name: "Café Ice Avelã", description: "Café espresso com leite, xarope de avelã e gelo.", price: "R$ 22" },
        { name: "Café Ice Latte", description: "Café gelado com gelo e leite.", price: "R$ 20" },
        { name: "Frapê de Caramelo", description: "Café espresso batido com sorvete de creme, calda de caramelo e chantilly.", price: "R$ 28" },
        { name: "Matcha Latte", description: "Matcha e leite vaporizado.", price: "R$ 17" },
        { name: "Ice Matcha Latte", description: "Matcha, gelo e leite.", price: "R$ 18" },
        { name: "Expresso Tônica", description: "Café espresso, água tônica, xarope de limão, café e gelo.", price: "R$ 24" },
        { name: "Chás Diversos", price: "R$ 12" },
      ],
    }],
  },
  {
    id: "alcoolicos", label: "Cafés Alcoólicos", icon: Wine,
    sections: [{
      title: "Cafés Alcoólicos",
      subtitle: "Clássicos e autorais que unem café especial a destilados",
      items: [
        { name: "Espresso Martini", description: "Vodka, licor de café, café espresso, xarope simples artesanal.", price: "R$ 38" },
        { name: "Coffee Sour", description: "Licor de café, suco de limão, xarope simples artesanal, albumina.", price: "R$ 32" },
        { name: "Taipei Capuccino", description: "Cappuccino cremoso com leite vaporizado, calda de caramelo e um toque marcante de rum ouro.", price: "R$ 36" },
        { name: "Carajillo", description: "Licor 43 e café espresso.", price: "R$ 36" },
      ],
    }],
  },
  {
    id: "bebidas", label: "Sucos & Bebidas", icon: Droplets,
    sections: [{
      title: "Sucos e Bebidas",
      items: [
        { name: "Sucos Naturais (polpa)", description: "Sabores: abacaxi, acerola, morango, maracujá.", price: "R$ 16" },
        { name: "Suco de Frutas Vermelhas", description: "Morango, framboesa e mirtilo juntos.", price: "R$ 20" },
        { name: "Sucos Detox (Natural)", description: "100% natural, feito de abacaxi, maçã, couve, limão, hortelã, gengibre, linhaça dourada e sem açúcar.", price: "R$ 20" },
        { name: "Soda Italiana", description: "Amora | Cranberry | Limão Siciliano | Maçã Verde | Tangerina", price: "R$ 28" },
        { name: "Suco de Laranja (Macrovita)", price: "R$ 10" },
        { name: "Água com ou sem gás", price: "R$ 9" },
        { name: "Coca-Cola lata / Coca Zero lata", price: "R$ 9 cada" },
        { name: "Guaraná / Fanta Laranja / Fanta Uva", price: "R$ 9 cada" },
        { name: "Água Tônica Schweppes", price: "R$ 12" },
        { name: "Citrus Schweppes", price: "R$ 12" },
        { name: "Itubaína Long Neck", price: "R$ 12" },
        { name: "Kombucha", description: "Diversos sabores.", price: "R$ 12" },
      ],
    }],
  },
  {
    id: "cervejas", label: "Chopp & Cervejas", icon: Beer,
    sections: [{
      title: "Chopp e Cervejas",
      items: [
        { name: "Chopp Heineken 300ml", price: "R$ 18" },
        { name: "Cerveja Heineken Long Neck", price: "R$ 20" },
        { name: "Cerveja Heineken Long Neck Zero", price: "R$ 20" },
        { name: "Cerveja Amstel Ultra Long Neck Zero Glúten", price: "R$ 18" },
        { name: "Cerveja Praya Lager Long Neck", price: "R$ 20" },
        { name: "Clássica Long Neck", price: "R$ 20" },
        { name: "Cerveja Blue Moon Long Neck", price: "R$ 22" },
        { name: "Cerveja Lagunitas IPA Long Neck", price: "R$ 22" },
      ],
    }],
  },
  {
    id: "emporio", label: "Empório Taipei", icon: ShoppingBag,
    sections: [{
      title: "Empório Taipei",
      subtitle: "Transforme sua casa em um espaço de sabores únicos com as delícias do nosso Empório.",
      items: [
        { name: "Doces e compotas", description: "Geleias caseiras, mel puro, mel de bracatinga, goiabada cascão, compotas irresistíveis e doces de Minas." },
        { name: "Queijos e Frios", description: "Queijos artesanais e uma seleção especial de frios e embutidos, como jamón, salame, copa e lombo." },
        { name: "Pães e Gourmet", description: "Pães de fermentação natural, molhos exclusivos, chocolates de Gramado, waffles, azeites aromáticos e leites premium." },
        { name: "Saúde e Bem-Estar", description: "Produtos artesanais para dietas restritas, como opções sem glúten, lactose e diet." },
        { name: "Cafés e Vinhos", description: "Nossos cafés especiais e os vinhos do cardápio, prontos para enriquecer seus momentos em casa." },
      ],
    }],
  },
];

function MenuItemRow({ item }: { item: MenuItem }) {
  const hasMultiPrice = item.price && typeof item.price === "object";
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="py-4 group border-b border-dashed border-taipei-beige/40 last:border-0"
    >
      <div className="flex flex-col gap-1.5">
        <div className="flex items-baseline justify-between gap-2">
          <h4 className="font-serif text-lg font-bold text-taipei-brown group-hover:text-taipei-red transition-colors duration-300">
            {item.name}
          </h4>
          {!hasMultiPrice && item.price && (
            <span className="flex-grow border-b border-dotted border-taipei-brown/20 mx-2 self-end mb-1" />
          )}
          {!hasMultiPrice && item.price && (
            <span className="text-taipei-red font-semibold text-base md:text-lg whitespace-nowrap flex-shrink-0">
              {item.price as string}
            </span>
          )}
        </div>
        {item.description && (
          <p className="text-sm text-taipei-brown/75 leading-relaxed italic pr-4">
            {item.description}
          </p>
        )}
        {hasMultiPrice && (
          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1.5">
            {Object.entries(item.price as { [key: string]: string }).map(([k, v]) => (
              <span key={k} className="text-xs text-taipei-brown/80 bg-taipei-cream px-2 py-0.5 rounded-lg border border-taipei-beige/30">
                <span className="font-medium text-taipei-brown/70">{k}:</span>{" "}
                <span className="text-taipei-red font-semibold">{v}</span>
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function Menu() {
  const [activeTab, setActiveTab] = useState(menuData[0].id);
  const tabsRef = useRef<HTMLDivElement>(null);
  const [showScrollIndicator, setShowScrollIndicator] = useState(true);

  const handleScroll = () => {
    if (tabsRef.current) {
      if (tabsRef.current.scrollLeft > 20) {
        setShowScrollIndicator(false);
      } else {
        setShowScrollIndicator(true);
      }
    }
  };

  const scrollTabs = (direction: "left" | "right") => {
    if (tabsRef.current) {
      const scrollAmount = 300;
      tabsRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <Header />
      <WhatsAppButtonTracked />
      <main className="min-h-screen">
        {/* Hero */}
        <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image src="/images/menu/cafe-especial.jpg" alt="Menu Taipei Coffee House" fill sizes="100vw" className="object-cover object-[center_45%]" priority quality={75} />
            <div className="absolute inset-0 bg-gradient-to-br from-taipei-brown/80 via-taipei-red/60 to-taipei-brown/80" />
          </div>
          <div className="relative text-center px-4 z-10">
            <motion.h1 className="text-4xl md:text-6xl font-serif text-white mb-3" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              Cardápio Taipei Coffee House
            </motion.h1>
            <motion.p className="text-lg text-taipei-cream" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}>
              Servido de terça a domingo, com cafés especiais, brunch no fim de semana e culinária taiwanesa.
            </motion.p>
          </div>
        </section>

        <section className="py-16 px-4 bg-taipei-cream min-h-screen">
          <div className="container mx-auto max-w-5xl">

            {/* Carousel de categorias com scroll horizontal */}
            <div className="relative mb-12 px-4 md:px-0">
              {/* Fade gradiente para mobile indicando continuação do scroll */}
              <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-taipei-cream to-transparent pointer-events-none z-10 md:hidden" />
              <div className="absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-taipei-cream to-transparent pointer-events-none z-10 md:hidden" />

              {/* Indicador de scroll lateral no mobile */}
              <AnimatePresence>
                {showScrollIndicator && (
                  <motion.div
                    initial={{ opacity: 0, x: -5 }}
                    animate={{ 
                      opacity: [0, 0.9, 0.9, 0],
                      x: [-4, 6, 6, -4]
                    }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-20 md:hidden bg-taipei-red/90 text-white px-2.5 py-1.5 rounded-full shadow-lg pointer-events-none flex items-center gap-1 border border-white/20"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider pl-1">Ver mais</span>
                    <ChevronRight size={14} className="mr-0.5" />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Botão esquerdo de rolagem */}
              <button
                onClick={() => scrollTabs("left")}
                className="hidden md:flex absolute -left-5 top-1/2 -translate-y-1/2 z-10 bg-white/95 hover:bg-taipei-red hover:text-white text-taipei-red shadow-lg border border-taipei-beige/50 w-10 h-10 rounded-full items-center justify-center transition-all"
                aria-label="Rolar para esquerda"
              >
                <ChevronLeft size={20} />
              </button>

              {/* Contêiner de categorias com scroll horizontal */}
              <div
                ref={tabsRef}
                onScroll={handleScroll}
                role="tablist"
                aria-label="Categorias do cardápio"
                className="flex gap-3 overflow-x-auto scroll-smooth py-2 px-6 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {menuData.map((cat) => {
                  const Icon = cat.icon;
                  const isActive = activeTab === cat.id;
                  return (
                    <motion.button
                      key={cat.id}
                      id={`tab-${cat.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`panel-${cat.id}`}
                      onClick={() => setActiveTab(cat.id)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`flex flex-col items-center gap-2 p-3 min-w-[110px] sm:min-w-[115px] md:min-w-[125px] rounded-2xl text-center transition-all flex-shrink-0 ${
                        isActive
                          ? "bg-taipei-red text-white shadow-lg"
                          : "bg-white text-taipei-brown hover:bg-taipei-beige/40 border border-taipei-beige/50 shadow-sm"
                      }`}
                    >
                      <Icon size={22} className={isActive ? "text-white" : "text-taipei-red"} />
                      <span className="text-xs font-semibold leading-tight">{cat.label}</span>
                    </motion.button>
                  );
                })}
              </div>

              {/* Botão direito de rolagem */}
              <button
                onClick={() => scrollTabs("right")}
                className="hidden md:flex absolute -right-5 top-1/2 -translate-y-1/2 z-10 bg-white/95 hover:bg-taipei-red hover:text-white text-taipei-red shadow-lg border border-taipei-beige/50 w-10 h-10 rounded-full items-center justify-center transition-all"
                aria-label="Rolar para direita"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Todas as categorias ficam presentes no HTML inicial (acessíveis por ARIA tabpanel) para buscadores e IAs */}
            {menuData.map((cat) => {
              const isActive = activeTab === cat.id;
              return (
                <div
                  key={cat.id}
                  id={`panel-${cat.id}`}
                  role="tabpanel"
                  aria-labelledby={`tab-${cat.id}`}
                  hidden={!isActive}
                  className={isActive ? "space-y-8" : "hidden"}
                >
                  {cat.sections.map((section, si) => (
                    <div key={si} className="bg-white rounded-3xl p-6 md:p-10 shadow-lg border border-taipei-beige/30 relative overflow-hidden">
                      <div className="mb-6 text-center md:text-left">
                        <h2 className="text-2xl md:text-3xl font-serif text-taipei-red inline-block relative pb-2">
                          {section.title}
                          <span className="absolute bottom-0 left-0 md:left-0 right-0 md:right-auto w-16 h-0.5 bg-taipei-red mx-auto md:mx-0" />
                        </h2>
                        {section.subtitle && <p className="text-sm md:text-base text-taipei-brown/70 mt-2 italic">{section.subtitle}</p>}
                      </div>

                      {/* Grid em duas colunas no desktop */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2">
                        {section.items.map((item, ii) => <MenuItemRow key={ii} item={item} />)}
                      </div>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </section>

        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
