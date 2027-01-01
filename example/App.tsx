import { CoffeeIcon } from "lucide-react"

import { Hero } from "@/components/hero"
import { HoursWindow } from "@/components/hours-window"
import {
  CollectPictogram,
  CupPictogram,
  PayPictogram,
  SpeakPictogram,
} from "@/components/pictograms"
import { StepsPanel } from "@/components/steps-panel"
import { TiledFooter } from "@/components/tiled-footer"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { IndicatorPanel } from "@/components/ui/indicator-panel"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const STEPS = [
  { icon: <CupPictogram />, label: "Pick a drink" },
  { icon: <SpeakPictogram />, label: "Say how sweet" },
  { icon: <PayPictogram />, label: "Pay" },
  { icon: <CollectPictogram />, label: "Collect it" },
]
const COFFEE = [
  ["Kopi", "Coffee, condensed milk"],
  ["Kopi-C", "Coffee, evaporated milk, sugar"],
  ["Kopi-O", "Coffee, sugar"],
  ["Kopi-O kosong", "Coffee, nothing added"],
]
const TEA = [
  ["Teh", "Tea, condensed milk"],
  ["Teh-C", "Tea, evaporated milk, sugar"],
  ["Teh-O", "Tea, sugar"],
  ["Teh-O kosong", "Tea, nothing added"],
]

const READY = {
  label: "Order ready",
  instruction: "Collect it at the counter.",
}
const FAILED = {
  label: "Payment failed",
  instruction: "Try another card, or pay at the counter.",
}

function DrinksTable({ drinks }: { drinks: string[][] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[36%]">Order</TableHead>
          <TableHead>What you get</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {drinks.map(([order, contents]) => (
          <TableRow key={order}>
            <TableCell className="font-bold">{order}</TableCell>
            <TableCell>{contents}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

function Parts() {
  return (
    <section className="px-4.5 sm:px-7">
      <div className="mx-auto max-w-6xl space-y-7 pb-10">
        <h2 className="text-3xl">Parts</h2>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-5">
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="destructive">Delete</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
          <Button size="lg">Large</Button>
          <Button size="sm">Small</Button>
          <Button size="xs">Extra small</Button>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="secondary" size="icon" aria-label="Order">
                <CoffeeIcon />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Order</TooltipContent>
          </Tooltip>
          <Button disabled>Disabled</Button>
        </div>
        <div className="grid items-start gap-5 rounded-4xl bg-primary p-6 sm:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Kaya toast</CardTitle>
              <CardDescription>
                Coconut jam and butter on thin toast.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button>Add</Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Soft-boiled eggs</CardTitle>
              <CardDescription>Two eggs, with dark soy sauce.</CardDescription>
            </CardHeader>
            <CardFooter>Mornings only</CardFooter>
          </Card>
          <Card variant="important">
            <CardHeader>
              <CardTitle>Closed for New Year</CardTitle>
            </CardHeader>
            <CardContent>Back at 6am on 2 January.</CardContent>
          </Card>
        </div>
        <div className="grid gap-7 sm:grid-cols-2">
          <div className="space-y-3">
            <Label htmlFor="name">Name</Label>
            <Input id="name" defaultValue="Mei" />
            <Label htmlFor="drink">Drink</Label>
            <Select defaultValue="Kopi-O">
              <SelectTrigger id="drink" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {COFFEE.map(([order]) => (
                  <SelectItem key={order} value={order}>
                    {order}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Label htmlFor="note">Note</Label>
            <Textarea id="note" placeholder="Less ice, please" />
            <Label className="text-[15px] font-normal">
              <Checkbox defaultChecked /> Takeaway
            </Label>
            <Label className="justify-between text-[15px] font-normal">
              Remember my order <Switch defaultChecked />
            </Label>
          </div>
          <div className="space-y-4">
            <div className="flex gap-3">
              <Badge>Open</Badge>
              <Badge variant="secondary">New</Badge>
              <Badge variant="destructive">Sold out</Badge>
              <Badge variant="outline">Halal</Badge>
            </div>
            <IndicatorPanel ready={READY} failed={FAILED} lit="ready" />
            <IndicatorPanel ready={READY} failed={FAILED} lit="failed" />
            <IndicatorPanel ready={READY} failed={FAILED} />
            <Alert>
              <AlertTitle>Card saved</AlertTitle>
              <AlertDescription>Use it for your next order.</AlertDescription>
            </Alert>
            <div className="flex gap-3">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline">Order menu</Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-52">
                  <DropdownMenuItem>Edit order</DropdownMenuItem>
                  <DropdownMenuItem>Order again</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="destructive">
                    Cancel order
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="destructive">Remove card</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Remove card</DialogTitle>
                    <DialogDescription>
                      You will need a new card for your next order.
                    </DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <DialogClose asChild>
                      <Button variant="outline">Cancel</Button>
                    </DialogClose>
                    <Button variant="destructive">Remove</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <TooltipProvider>
      <Hero
        name="Kopi Corner"
        links={[
          { label: "Menu", href: "#menu" },
          { label: "Find us", href: "#find-us" },
        ]}
        title="Coffee the way you ask for it"
        text="Kopi and teh, made to order."
        action={
          <Button variant="secondary" asChild>
            <a href="#menu">See the menu</a>
          </Button>
        }
      >
        <StepsPanel steps={STEPS} />
      </Hero>
      <main>
        <section id="menu" className="px-4.5 sm:px-7">
          <div className="relative mx-auto max-w-6xl pt-22 pb-8 sm:pt-6.5">
            <HoursWindow
              title="Open daily"
              text="6am to 9pm"
              className="absolute -top-10 right-0"
            />
            <Tabs defaultValue="coffee" className="gap-5.5">
              <div className="flex items-center justify-between gap-5 sm:justify-start">
                <h2 className="text-3xl">Menu</h2>
                <TabsList>
                  <TabsTrigger value="coffee">Coffee</TabsTrigger>
                  <TabsTrigger value="tea">Tea</TabsTrigger>
                </TabsList>
              </div>
              <TabsContent value="coffee">
                <DrinksTable drinks={COFFEE} />
              </TabsContent>
              <TabsContent value="tea">
                <DrinksTable drinks={TEA} />
              </TabsContent>
            </Tabs>
          </div>
        </section>
        <Parts />
      </main>
      <TiledFooter name="Kopi Corner" />
    </TooltipProvider>
  )
}
